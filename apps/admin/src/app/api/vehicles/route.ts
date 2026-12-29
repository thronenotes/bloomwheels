// apps/admin/src/app/api/vehicles/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const vehicles = await prisma.vehicle.findMany({
      include: {
        pro: { select: { firstName: true, lastName: true } },
        ratings: { select: { overall: true } },
        _count: { select: { bookings: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    type VehicleRow = (typeof vehicles)[number];

    return NextResponse.json({
      vehicles: vehicles.map((v: VehicleRow) => {
        const loc = v.pickupLocation as { city?: string } | null;
        const avgRating =
          v.ratings.length > 0
            ? v.ratings.reduce((sum, r) => sum + r.overall, 0) / v.ratings.length
            : 0;

        return {
          id: v.id,
          name: v.name,
          category: v.category,
          make: v.make,
          year: v.year,
          basePrice: Number(v.basePrice),
          rating: Number(avgRating.toFixed(1)),
          status: v.isApproved ? "APPROVED" : "PENDING",
          isAvailable: v.isAvailable,
          proName: `${v.pro.firstName} ${v.pro.lastName}`,
          location: typeof loc === "object" && loc !== null ? loc.city || "Location set" : "Location set",
          bookings: v._count.bookings,
        };
      }),
    });
  } catch (error) {
    console.error("Admin vehicles GET error:", error);
    return NextResponse.json({ error: "Failed to load vehicles" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { vehicleId, action } = await request.json();
    if (!vehicleId || !["APPROVE", "REJECT"].includes(action)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const updated = await prisma.vehicle.update({
      where: { id: vehicleId },
      data: {
        isApproved: action === "APPROVE",
        isAvailable: action === "APPROVE",
      },
      select: { id: true, isApproved: true, isAvailable: true },
    });

    return NextResponse.json({ vehicle: updated });
  } catch (error) {
    console.error("Admin vehicles PATCH error:", error);
    return NextResponse.json({ error: "Failed to update vehicle" }, { status: 500 });
  }
}
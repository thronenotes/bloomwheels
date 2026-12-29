import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const vehicles = await prisma.vehicle.findMany({
      where: { proId: auth.userId },
      include: {
        _count: { select: { bookings: true } },
        ratings: { select: { overall: true } },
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

        const status = !v.isApproved
          ? "UNAVAILABLE"
          : v.isAvailable
          ? "AVAILABLE"
          : "RENTED";

        return {
          id: v.id,
          name: v.name,
          category: v.category,
          subType: v.subType,
          make: v.make,
          year: v.year,
          basePrice: Number(v.basePrice),
          rating: Number(avgRating.toFixed(1)),
          bookings: v._count.bookings,
          status,
          image:
            Array.isArray(v.images) && v.images.length > 0
              ? String(v.images[0])
              : "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400",
          iotEnabled: Boolean(v.iotEnabled),
          location: typeof loc === "object" && loc !== null ? loc.city || "Location set" : "Location set",
        };
      }),
    });
  } catch (error) {
    console.error("Pro fleet GET error:", error);
    return NextResponse.json({ error: "Failed to load fleet" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      category = "CAR",
      subType = "LUXURY_SEDAN",
      make,
      model,
      year,
      basePrice,
      customTerms,
      iotEnabled = false,
      city = "Lagos, Nigeria",
    } = body;

    if (!make || !model || !basePrice) {
      return NextResponse.json(
        { error: "Make, model, and daily price are required" },
        { status: 400 }
      );
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        proId: auth.userId,
        name: `${make} ${model}`.trim(),
        category,
        subType,
        make: String(make).trim(),
        model: String(model).trim(),
        year: Number(year) || new Date().getFullYear(),
        basePrice: Number(basePrice),
        customTerms: customTerms ? String(customTerms) : null,
        iotEnabled: Boolean(iotEnabled),
        pickupLocation: { city },
        isAvailable: true,
        isApproved: false,
      },
    });

    return NextResponse.json({ vehicle }, { status: 201 });
  } catch (error) {
    console.error("Pro fleet POST error:", error);
    return NextResponse.json({ error: "Failed to create vehicle" }, { status: 500 });
  }
}
// apps/admin/src/app/api/bookings/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const bookings = await prisma.booking.findMany({
      include: {
        vehicle: { select: { name: true, category: true, pickupLocation: true } },
        client: { select: { firstName: true, lastName: true } },
        pro: { select: { firstName: true, lastName: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    type BookingRow = (typeof bookings)[number];

    return NextResponse.json({
      bookings: bookings.map((b: BookingRow) => ({
        id: b.id,
        bookingNumber: b.bookingNumber,
        vehicle: b.vehicle.name,
        category: b.vehicle.category,
        client: `${b.client.firstName} ${b.client.lastName}`,
        pro: `${b.pro.firstName} ${b.pro.lastName}`,
        startDate: b.startDate,
        endDate: b.endDate,
        amount: Number(b.totalAmount),
        status: b.status,
      })),
    });
  } catch (error) {
    console.error("Admin bookings error:", error);
    return NextResponse.json({ error: "Failed to load bookings" }, { status: 500 });
  }
}
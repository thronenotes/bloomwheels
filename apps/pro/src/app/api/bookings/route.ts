import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const bookings = await prisma.booking.findMany({
      where: { proId: auth.userId },
      include: {
        vehicle: { select: { name: true, category: true, pickupLocation: true } },
        client: { select: { firstName: true, lastName: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    type BookingRow = (typeof bookings)[number];

    return NextResponse.json({
      bookings: bookings.map((b: BookingRow) => {
        const loc = b.vehicle.pickupLocation as { city?: string } | null;
        return {
          id: b.id,
          bookingNumber: b.bookingNumber,
          vehicle: b.vehicle.name,
          category: b.vehicle.category,
          client: `${b.client.firstName} ${b.client.lastName}`,
          clientPhone: b.client.phone || "",
          startDate: b.startDate,
          endDate: b.endDate,
          amount: Number(b.totalAmount),
          status: b.status,
          serviceType: b.serviceType,
          pickupLocation: typeof loc === "object" && loc !== null ? loc.city || "Location set" : "Location set",
        };
      }),
    });
  } catch (error) {
    console.error("Pro bookings error:", error);
    return NextResponse.json({ error: "Failed to load bookings" }, { status: 500 });
  }
}
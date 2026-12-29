import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [
      user,
      vehicleCount,
      activeBookingsCount,
      earningsAgg,
      avgRatingAgg,
      recentBookings,
      vehiclesByCategory,
    ] = await Promise.all([
      prisma.user.findUnique({
        where: { id: auth.userId },
        select: { id: true, firstName: true, lastName: true, email: true, role: true, status: true },
      }),
      prisma.vehicle.count({ where: { proId: auth.userId } }),
      prisma.booking.count({
        where: { proId: auth.userId, status: { in: ["ACTIVE", "CONFIRMED", "EXTENDED"] } },
      }),
      prisma.earning.aggregate({
        where: { proId: auth.userId },
        _sum: { netAmount: true, platformFee: true, amount: true },
      }),
      prisma.rating.aggregate({
        where: { ratedId: auth.userId },
        _avg: { overall: true },
      }),
      prisma.booking.findMany({
        where: { proId: auth.userId },
        include: {
          vehicle: { select: { name: true, category: true } },
          client: { select: { firstName: true, lastName: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
      prisma.vehicle.groupBy({
        by: ["category"],
        where: { proId: auth.userId },
        _count: { category: true },
      }),
    ]);

    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    type RecentBookingRow = (typeof recentBookings)[number];
    type CategoryGroupRow = (typeof vehiclesByCategory)[number];

    return NextResponse.json({
      user,
      stats: {
        totalVehicles: vehicleCount,
        activeBookings: activeBookingsCount,
        totalEarnings: Number(earningsAgg._sum.netAmount ?? 0),
        avgRating: Number(avgRatingAgg._avg.overall ?? 0).toFixed(1),
      },
      recentBookings: recentBookings.map((b: RecentBookingRow) => ({
        id: b.bookingNumber,
        vehicle: b.vehicle.name,
        category: b.vehicle.category,
        client: `${b.client.firstName} ${b.client.lastName}`,
        dates: `${new Date(b.startDate).toLocaleDateString()} - ${new Date(b.endDate).toLocaleDateString()}`,
        amount: Number(b.totalAmount),
        status: b.status,
      })),
      vehiclesByCategory: vehiclesByCategory.map((g: CategoryGroupRow) => ({
        name: g.category,
        value: g._count.category,
      })),
    });
  } catch (error) {
    console.error("Pro dashboard error:", error);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [
      totalBookings,
      activeUsers,
      earningsAgg,
      ratingAgg,
      vehiclesByCategory,
      disputes,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.user.count({ where: { status: "ACTIVE" } }),
      prisma.earning.aggregate({ _sum: { amount: true, platformFee: true } }),
      prisma.rating.aggregate({ _avg: { overall: true } }),
      prisma.vehicle.groupBy({
        by: ["category"],
        _count: { category: true },
      }),
      prisma.dispute.findMany({
        select: { createdAt: true },
        orderBy: { createdAt: "asc" },
      }),
    ]);

    type CategoryGroup = (typeof vehiclesByCategory)[number];
    type DisputeDateRow = (typeof disputes)[number];

    const totalVehicles = vehiclesByCategory.reduce(
      (sum: number, g: CategoryGroup) => sum + g._count.category,
      0
    );

    const categoryDistribution = vehiclesByCategory.map((g: CategoryGroup) => ({
      name: g.category,
      count: g._count.category,
      value: totalVehicles > 0 ? Math.round((g._count.category / totalVehicles) * 100) : 0,
    }));

    const disputeMonthMap = new Map<string, number>();
    for (const d of disputes as DisputeDateRow[]) {
      const key = new Date(d.createdAt).toLocaleString("en-US", { month: "short" });
      disputeMonthMap.set(key, (disputeMonthMap.get(key) ?? 0) + 1);
    }

    const disputeTrends = Array.from(disputeMonthMap.entries()).map(([month, count]) => ({
      month,
      disputes: count,
    }));

    return NextResponse.json({
      kpis: {
        totalRevenue: Number(earningsAgg._sum.amount ?? 0),
        platformFees: Number(earningsAgg._sum.platformFee ?? 0),
        totalBookings,
        activeUsers,
        avgRating: Number(ratingAgg._avg.overall ?? 0).toFixed(1),
      },
      categoryDistribution,
      disputeTrends,
    });
  } catch (error) {
    console.error("Admin analytics error:", error);
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}
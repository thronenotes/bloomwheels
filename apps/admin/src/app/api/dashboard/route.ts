import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [totalUsers, totalVehicles, activeBookings, earningsAgg, roleGroups, recentAudit] =
      await Promise.all([
        prisma.user.count(),
        prisma.vehicle.count(),
        prisma.booking.count({ where: { status: { in: ["ACTIVE", "CONFIRMED", "EXTENDED"] } } }),
        prisma.earning.aggregate({ _sum: { platformFee: true, amount: true } }),
        prisma.user.groupBy({ by: ["role"], _count: { role: true } }),
        prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
      ]);

    type RoleGroup = (typeof roleGroups)[number];
    type AuditRow = (typeof recentAudit)[number];

    return NextResponse.json({
      stats: {
        totalUsers,
        totalVehicles,
        activeBookings,
        totalRevenue: Number(earningsAgg._sum.platformFee ?? earningsAgg._sum.amount ?? 0),
      },
      userDistribution: roleGroups.map((r: RoleGroup) => ({
        name: r.role,
        value: r._count.role,
      })),
      recentActivity: recentAudit.map((a: AuditRow) => ({
        type: a.action,
        desc: `${a.action} on ${a.entity}${a.entityId ? ` (${a.entityId})` : ""}`,
        time: a.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
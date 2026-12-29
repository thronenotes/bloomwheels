import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [user, upcomingBookings, totalSpentAgg, activeCount, ratingsCount, notifications] =
      await Promise.all([
        prisma.user.findUnique({
          where: { id: auth.userId },
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            status: true,
            emailVerified: true,
            wallet: { select: { balance: true, currency: true } },
          },
        }),
        prisma.booking.findMany({
          where: {
            clientId: auth.userId,
            status: { in: ["PENDING", "CONFIRMED", "ACTIVE", "EXTENDED"] },
          },
          include: {
            vehicle: { select: { id: true, name: true, images: true, pickupLocation: true } },
          },
          orderBy: { startDate: "asc" },
          take: 5,
        }),
        prisma.booking.aggregate({
          where: {
            clientId: auth.userId,
            status: { in: ["CONFIRMED", "ACTIVE", "EXTENDED", "COMPLETED"] },
          },
          _sum: { totalAmount: true },
        }),
        prisma.booking.count({
          where: { clientId: auth.userId, status: { in: ["CONFIRMED", "ACTIVE", "EXTENDED"] } },
        }),
        prisma.rating.count({ where: { raterId: auth.userId } }),
        prisma.notification.findMany({
          where: { userId: auth.userId },
          orderBy: { createdAt: "desc" },
          take: 6,
        }),
      ]);

    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({
      user,
      stats: {
        walletBalance: Number(user.wallet?.balance ?? 0),
        currency: user.wallet?.currency ?? "USD",
        totalSpent: Number(totalSpentAgg._sum.totalAmount ?? 0),
        activeBookings: activeCount,
        ratingsGiven: ratingsCount,
      },
      upcomingBookings,
      notifications,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
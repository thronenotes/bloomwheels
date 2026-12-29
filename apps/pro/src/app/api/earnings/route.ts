import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [earnings, payouts] = await Promise.all([
      prisma.earning.findMany({
        where: { proId: auth.userId },
        orderBy: { createdAt: "desc" },
      }),
      prisma.payout.findMany({
        where: { proId: auth.userId },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    type EarningRow = (typeof earnings)[number];
    type PayoutRow = (typeof payouts)[number];

    const totalEarnings = earnings.reduce(
      (sum: number, e: EarningRow) => sum + Number(e.amount),
      0
    );
    const platformFees = earnings.reduce(
      (sum: number, e: EarningRow) => sum + Number(e.platformFee),
      0
    );
    const netEarnings = earnings.reduce(
      (sum: number, e: EarningRow) => sum + Number(e.netAmount),
      0
    );

    return NextResponse.json({
      summary: {
        totalEarnings,
        platformFees,
        netEarnings,
        totalBookings: earnings.length,
      },
      payouts: payouts.map((p: PayoutRow) => ({
        id: p.id,
        amount: Number(p.amount),
        method: p.method,
        status: p.status,
        date: p.createdAt,
      })),
    });
  } catch (error) {
    console.error("Pro earnings error:", error);
    return NextResponse.json({ error: "Failed to load earnings" }, { status: 500 });
  }
}
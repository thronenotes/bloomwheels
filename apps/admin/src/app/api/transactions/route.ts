// apps/admin/src/app/api/transactions/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [earnings, payouts] = await Promise.all([
      prisma.earning.findMany({
        include: {
          pro: { select: { firstName: true, lastName: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.payout.findMany({
        include: {
          pro: { select: { firstName: true, lastName: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    type EarningRow = (typeof earnings)[number];
    type PayoutRow = (typeof payouts)[number];

    const earningTxns = earnings.flatMap((e: EarningRow) => [
      {
        id: `ERN-${e.id.slice(0, 6).toUpperCase()}`,
        type: "BOOKING_PAYMENT",
        amount: Number(e.amount),
        user: `${e.pro.firstName} ${e.pro.lastName}`,
        description: `Booking earning (${e.status})`,
        status: "COMPLETED",
        createdAt: e.createdAt.toISOString(),
      },
      {
        id: `FEE-${e.id.slice(0, 6).toUpperCase()}`,
        type: "PLATFORM_FEE",
        amount: Number(e.platformFee),
        user: `${e.pro.firstName} ${e.pro.lastName}`,
        description: "Platform commission fee",
        status: "COMPLETED",
        createdAt: e.createdAt.toISOString(),
      },
    ]);

    const payoutTxns = payouts.map((p: PayoutRow) => ({
      id: `PAY-${p.id.slice(0, 6).toUpperCase()}`,
      type: "WITHDRAWAL",
      amount: -Number(p.amount),
      user: `${p.pro.firstName} ${p.pro.lastName}`,
      description: `Host payout via ${p.method}`,
      status: p.status,
      createdAt: p.createdAt.toISOString(),
    }));

    const transactions = [...earningTxns, ...payoutTxns].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const totalVolume = earnings.reduce((sum: number, e: EarningRow) => sum + Number(e.amount), 0);
    const platformFees = earnings.reduce((sum: number, e: EarningRow) => sum + Number(e.platformFee), 0);
    const pendingPayouts = payouts
      .filter((p: PayoutRow) => p.status === "PENDING")
      .reduce((sum: number, p: PayoutRow) => sum + Number(p.amount), 0);

    return NextResponse.json({
      transactions,
      summary: {
        totalVolume,
        platformFees,
        pendingPayouts,
        totalCount: transactions.length,
      },
    });
  } catch (error) {
    console.error("Admin transactions GET error:", error);
    return NextResponse.json({ error: "Failed to load transactions" }, { status: 500 });
  }
}
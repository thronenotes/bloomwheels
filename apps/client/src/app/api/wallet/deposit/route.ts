import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount, paymentMethodId } = await request.json();

    if (!amount || amount < 10) {
      return NextResponse.json({ error: "Minimum deposit is $10" }, { status: 400 });
    }

    if (amount > 50000) {
      return NextResponse.json({ error: "Maximum deposit is $50,000" }, { status: 400 });
    }

    // In production, integrate Stripe here:
    // const paymentIntent = await stripe.paymentIntents.create({...})

    const wallet = await prisma.wallet.findUnique({
      where: { userId: authUser.userId },
    });

    if (!wallet) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 });
    }

    const newBalance = Number(wallet.balance) + amount;

    await prisma.wallet.update({
      where: { id: wallet.id },
      data: {
        balance: newBalance,
      },
    });

    await prisma.transaction.create({
      data: {
        walletId: wallet.id,
        type: "DEPOSIT",
        amount,
        balanceAfter: newBalance,
        description: "Wallet deposit via Stripe",
        status: "COMPLETED",
        stripePaymentId: paymentMethodId,
        metadata: { paymentMethodId },
      },
    });

    // Create notification
    await prisma.notification.create({
      data: {
        userId: authUser.userId,
        type: "WALLET_DEPOSIT",
        title: "Deposit Successful",
        message: `$${amount.toLocaleString()} has been added to your wallet.`,
        data: { amount },
      },
    });

    return NextResponse.json({
      success: true,
      newBalance,
      message: "Deposit successful",
    });
  } catch (error) {
    console.error("Deposit error:", error);
    return NextResponse.json({ error: "Deposit failed" }, { status: 500 });
  }
}
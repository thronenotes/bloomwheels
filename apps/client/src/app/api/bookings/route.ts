import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";
import { generateBookingNumber } from "@bloomwheels/shared";

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      vehicleId,
      startDate,
      endDate,
      serviceType = "SELF_DRIVE",
      termsAccepted,
    } = body;

    if (!vehicleId || !startDate || !endDate || !termsAccepted) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const vehicle = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
    });

    if (!vehicle || !vehicle.isAvailable || !vehicle.isApproved) {
      return NextResponse.json({ error: "Vehicle not available" }, { status: 400 });
    }

    // Check wallet balance
    const wallet = await prisma.wallet.findUnique({
      where: { userId: authUser.userId },
    });

    if (!wallet) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 400 });
    }

    // Calculate pricing
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

    if (days <= 0) {
      return NextResponse.json({ error: "Invalid dates" }, { status: 400 });
    }

    const baseTotal = Number(vehicle.basePrice) * days;
    let discount = 0;
    if (days >= 30) discount = baseTotal * (vehicle.monthlyDiscount / 100);
    else if (days >= 7) discount = baseTotal * (vehicle.weeklyDiscount / 100);

    let serviceFee = 0;
    let driverFee = null;
    let captainFee = null;
    let pilotFee = null;
    let crewFee = null;

    if (serviceType === "CHAUFFEUR" && vehicle.driverAvailable) {
      serviceFee = Number(vehicle.driverPrice || 0) * days;
      driverFee = vehicle.driverPrice;
    } else if (serviceType === "CAPTAIN" && vehicle.captainAvailable) {
      serviceFee = Number(vehicle.captainPrice || 0) * days;
      captainFee = vehicle.captainPrice;
    } else if (serviceType === "PILOT" && vehicle.pilotAvailable) {
      serviceFee = Number(vehicle.pilotPrice || 0) * days;
      pilotFee = vehicle.pilotPrice;
    } else if (serviceType === "CREWED" && vehicle.crewAvailable) {
      serviceFee = Number(vehicle.crewPrice || 0) * days;
      crewFee = vehicle.crewPrice;
    }

    const subtotal = baseTotal - discount + serviceFee;
    const platformFee = subtotal * 0.15;
    const totalAmount = subtotal + platformFee + Number(vehicle.securityDeposit);

    if (Number(wallet.balance) < totalAmount) {
      return NextResponse.json(
        { error: "Insufficient wallet balance. Please deposit funds.", required: totalAmount },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        bookingNumber: generateBookingNumber(),
        clientId: authUser.userId,
        proId: vehicle.proId,
        vehicleId: vehicle.id,
        serviceType,
        status: "PENDING",
        startDate: start,
        endDate: end,
        originalEndDate: end,
        basePrice: vehicle.basePrice,
        driverFee,
        captainFee,
        pilotFee,
        crewFee,
        discount,
        subtotal,
        platformFee,
        securityDeposit: vehicle.securityDeposit,
        totalAmount,
        paymentStatus: "PENDING",
        termsAccepted: true,
      },
    });

    // Hold funds in wallet
    await prisma.wallet.update({
      where: { id: wallet.id },
      data: {
        balance: { decrement: totalAmount },
        frozen: { increment: totalAmount },
      },
    });

    // Create transaction
    await prisma.transaction.create({
      data: {
        walletId: wallet.id,
        type: "BOOKING_PAYMENT",
        amount: -totalAmount,
        balanceAfter: Number(wallet.balance) - totalAmount,
        bookingId: booking.id,
        description: `Booking payment for ${vehicle.name}`,
        status: "COMPLETED",
      },
    });

    // Create notification for pro
    await prisma.notification.create({
      data: {
        userId: vehicle.proId,
        type: "BOOKING_CONFIRMED",
        title: "New Booking Request",
        message: `You have a new booking request for ${vehicle.name}`,
        data: { bookingId: booking.id },
      },
    });

    return NextResponse.json({ booking, totalAmount });
  } catch (error) {
    console.error("Booking creation error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where: any = {
      clientId: authUser.userId,
    };

    if (status) {
      where.status = status;
    }

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        vehicle: {
          select: {
            id: true,
            name: true,
            make: true,
            model: true,
            year: true,
            category: true,
            images: true,
          },
        },
        pro: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("Bookings fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}
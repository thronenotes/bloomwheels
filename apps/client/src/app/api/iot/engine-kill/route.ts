import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { bookingId, scheduledAt, reason } = await request.json();

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { vehicle: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    // Only pro or admin can schedule engine kill
    if (authUser.role !== "ADMIN" && authUser.userId !== booking.proId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const iotControl = await prisma.ioTControl.create({
      data: {
        vehicleId: booking.vehicleId,
        bookingId: booking.id,
        executedBy: authUser.userId,
        action: "ENGINE_KILL",
        status: "SCHEDULED",
        scheduledAt: new Date(scheduledAt),
        countdownMinutes: 120,
        reason: reason || "Rental period expired",
      },
    });

    // Create notification for client
    await prisma.notification.create({
      data: {
        userId: booking.clientId,
        type: "ENGINE_KILL_WARNING",
        title: "Engine Kill Scheduled",
        message: `Engine kill has been scheduled for your ${booking.vehicle.name}. Please return or extend your rental.`,
        data: { bookingId: booking.id, iotControlId: iotControl.id },
      },
    });

    // In production, send to IoT device via MQTT/WebSocket
    // await mqttClient.publish(`vehicle/${booking.vehicle.iotDeviceId}/command`, { action: "schedule_kill", ... });

    return NextResponse.json({ iotControl, message: "Engine kill scheduled" });
  } catch (error) {
    console.error("Engine kill schedule error:", error);
    return NextResponse.json({ error: "Failed to schedule engine kill" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { controlId } = await request.json();

    const control = await prisma.ioTControl.findUnique({
      where: { id: controlId },
      include: { vehicle: true, booking: true },
    });

    if (!control) {
      return NextResponse.json({ error: "Control not found" }, { status: 404 });
    }

    // Execute engine kill
    await prisma.ioTControl.update({
      where: { id: controlId },
      data: {
        status: "EXECUTED",
        executedAt: new Date(),
      },
    });

    await prisma.booking.update({
      where: { id: control.bookingId! },
      data: { status: "ENGINE_KILLED" },
    });

    // Create notification for client
   // After the engine kill logic, only create notification if booking exists
if (control.booking) {
  await prisma.notification.create({
    data: {
      userId: control.booking.clientId,
      type: "ENGINE_KILLED",
      title: "Engine Disabled",
      message: `The engine of your ${control.vehicle.name} has been disabled due to expired rental period.`,
    },
  });
}

    // In production: Send actual kill command to vehicle
    // await mqttClient.publish(`vehicle/${control.vehicle.iotDeviceId}/command`, { action: "kill_engine" });

    return NextResponse.json({ message: "Engine kill executed successfully" });
  } catch (error) {
    console.error("Engine kill execute error:", error);
    return NextResponse.json({ error: "Failed to execute engine kill" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const controlId = searchParams.get("id");

    if (!controlId) {
      return NextResponse.json({ error: "Control ID required" }, { status: 400 });
    }

    await prisma.ioTControl.update({
      where: { id: controlId },
      data: { status: "CANCELLED" },
    });

    return NextResponse.json({ message: "Engine kill cancelled" });
  } catch (error) {
    console.error("Engine kill cancel error:", error);
    return NextResponse.json({ error: "Failed to cancel engine kill" }, { status: 500 });
  }
}
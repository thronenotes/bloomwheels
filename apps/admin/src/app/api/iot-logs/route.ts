// apps/admin/src/app/api/iot-logs/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const logs = await prisma.ioTControl.findMany({
      include: {
        vehicle: { select: { name: true, category: true, iotDeviceId: true, pickupLocation: true } },
        booking: { select: { bookingNumber: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    type IoTLogRow = (typeof logs)[number];

    return NextResponse.json({
      logs: logs.map((l: IoTLogRow) => {
        const loc = l.vehicle.pickupLocation as { city?: string } | null;
        return {
          id: l.id,
          vehicle: l.vehicle.name,
          category: l.vehicle.category,
          deviceId: l.vehicle.iotDeviceId || `IOT-${l.vehicleId.slice(0, 6).toUpperCase()}`,
          action: l.action,
          status: l.status,
          bookingId: l.booking?.bookingNumber || "—",
          executedBy: "System",
          timestamp: (l.executedAt || l.scheduledAt || l.createdAt).toISOString(),
          reason: l.reason || "—",
          location: typeof loc === "object" && loc !== null ? loc.city || "Location set" : "Location set",
        };
      }),
    });
  } catch (error) {
    console.error("Admin IoT logs error:", error);
    return NextResponse.json({ error: "Failed to load IoT logs" }, { status: 500 });
  }
}
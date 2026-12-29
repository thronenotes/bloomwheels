import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const vehicles = await prisma.vehicle.findMany({
      where: {
        proId: auth.userId,
        iotEnabled: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    type IoTVehicleRow = (typeof vehicles)[number];

    return NextResponse.json({
      vehicles: vehicles.map((v: IoTVehicleRow) => {
        const loc = v.pickupLocation as { city?: string } | null;
        return {
          id: v.id,
          name: v.name,
          category: v.category,
          iotDeviceId: v.iotDeviceId || `IOT-${v.id.slice(0, 6).toUpperCase()}`,
          status: v.iotEnabled ? "ONLINE" : "OFFLINE",
          engineStatus: !v.isAvailable ? "RUNNING" : "STOPPED",
          location: typeof loc === "object" && loc !== null ? loc.city || "Location set" : "Location set",
          lastSeen: v.updatedAt.toISOString(),
          batteryLevel: 100,
        };
      }),
    });
  } catch (error) {
    console.error("Pro IoT GET error:", error);
    return NextResponse.json({ error: "Failed to load IoT vehicles" }, { status: 500 });
  }
}
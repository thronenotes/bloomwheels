// apps/admin/src/app/api/disputes/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const disputes = await prisma.dispute.findMany({
      include: {
        booking: {
          include: {
            vehicle: { select: { name: true, category: true } },
            client: { select: { firstName: true, lastName: true } },
            pro: { select: { firstName: true, lastName: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    type DisputeRow = (typeof disputes)[number];

    return NextResponse.json({
      disputes: disputes.map((d: DisputeRow) => ({
        id: d.id,
        bookingId: d.booking.bookingNumber,
        vehicle: d.booking.vehicle.name,
        category: d.booking.vehicle.category,
        client: `${d.booking.client.firstName} ${d.booking.client.lastName}`,
        pro: `${d.booking.pro.firstName} ${d.booking.pro.lastName}`,
        reason: d.reason,
        description: d.description,
        status: d.status,
        priority: "MEDIUM",
        createdAt: d.createdAt,
        amount: Number(d.booking.totalAmount),
        resolution: d.resolution,
      })),
    });
  } catch (error) {
    console.error("Admin disputes error:", error);
    return NextResponse.json({ error: "Failed to load disputes" }, { status: 500 });
  }
}
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id: params.id },
      include: {
        pro: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        ratings: {
          include: {
            rater: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
        bookings: {
          where: { status: { in: ["COMPLETED"] } },
          select: { id: true },
        },
      },
    });

    if (!vehicle) {
      return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
    }

    return NextResponse.json({ vehicle });
  } catch (error) {
    console.error("Vehicle detail error:", error);
    return NextResponse.json({ error: "Failed to fetch vehicle" }, { status: 500 });
  }
}
// apps/admin/src/app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [users, bookingCounts] = await Promise.all([
      prisma.user.findMany({
        include: {
          _count: {
            select: {
              vehicles: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.booking.groupBy({
        by: ["clientId"],
        _count: { clientId: true },
      }),
    ]);

    type UserRow = (typeof users)[number];
    type BookingCountRow = (typeof bookingCounts)[number];

    const bookingsByClient = new Map<string, number>(
      bookingCounts.map((b: BookingCountRow) => [b.clientId, b._count.clientId])
    );

    return NextResponse.json({
      users: users.map((u: UserRow) => ({
        id: u.id,
        firstName: u.firstName,
        lastName: u.lastName,
        email: u.email,
        phone: u.phone || "—",
        role: u.role,
        status: u.status,
        joinedAt: u.createdAt.toISOString(),
        bookings: bookingsByClient.get(u.id) ?? 0,
        vehicles: u._count.vehicles,
      })),
    });
  } catch (error) {
    console.error("Admin users GET error:", error);
    return NextResponse.json({ error: "Failed to load users" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { userId, status } = await request.json();
    if (!userId || !["ACTIVE", "SUSPENDED", "BANNED"].includes(status)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { status },
      select: { id: true, status: true },
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Admin users PATCH error:", error);
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}
// apps/admin/src/app/api/kyc/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const users = await prisma.user.findMany({
      where: { role: "PRO" },
      include: { _count: { select: { vehicles: true } } },
      orderBy: { createdAt: "desc" },
    });

    type ProUserRow = (typeof users)[number];

    return NextResponse.json({
      records: users.map((u: ProUserRow) => ({
        id: u.id,
        name: `${u.firstName} ${u.lastName}`,
        email: u.email,
        phone: u.phone || "—",
        role: u.role,
        status: u.status === "ACTIVE" ? "VERIFIED" : u.status === "SUSPENDED" ? "REJECTED" : "PENDING",
        submittedAt: u.createdAt.toISOString(),
        vehicleCount: u._count.vehicles,
      })),
    });
  } catch (error) {
    console.error("Admin KYC GET error:", error);
    return NextResponse.json({ error: "Failed to load KYC records" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const auth = getAuthUser();
  if (!auth || !isAdminRole(auth.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { userId, action } = await request.json();
    if (!userId || !["APPROVE", "REJECT"].includes(action)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        status: action === "APPROVE" ? "ACTIVE" : "SUSPENDED",
      },
      select: { id: true, status: true },
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("Admin KYC PATCH error:", error);
    return NextResponse.json({ error: "Failed to update KYC status" }, { status: 500 });
  }
}
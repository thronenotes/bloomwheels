import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "@bloomwheels/database";

const JWT_SECRET = process.env.JWT_SECRET || "bloomwheels-secret-key";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");
  const baseUrl = process.env.NEXT_PUBLIC_CLIENT_URL || request.nextUrl.origin;

  if (!token) {
    return NextResponse.redirect(`${baseUrl}/auth/login?verified=missing`);
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET) as {
      purpose?: string;
      userId?: string;
    };

    if (payload.purpose !== "email_verify" || !payload.userId) {
      return NextResponse.redirect(`${baseUrl}/auth/login?verified=invalid`);
    }

    await prisma.user.update({
      where: { id: payload.userId },
      data: { emailVerified: true },
    });

    return NextResponse.redirect(`${baseUrl}/dashboard?verified=1`);
  } catch {
    return NextResponse.redirect(`${baseUrl}/auth/login?verified=expired`);
  }
}
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { prisma } from "@bloomwheels/database";
import { signToken } from "@/lib/auth";
import { sendVerificationEmail } from "@/lib/email";

const JWT_SECRET = process.env.JWT_SECRET || "bloomwheels-secret-key";

export async function POST(request: NextRequest) {
  try {
    const {
      email,
      password,
      firstName,
      lastName,
      phone,
      role = "CLIENT",
    } = await request.json();

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedRole = role === "PRO" ? "PRO" : "CLIENT";

    const existing = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        password: hashedPassword,
        firstName: String(firstName).trim(),
        lastName: String(lastName).trim(),
        phone: phone ? String(phone).trim() : null,
        role: normalizedRole,
        status: normalizedRole === "PRO" ? "PENDING" : "ACTIVE",
      },
    });

    if (normalizedRole === "CLIENT") {
      await prisma.wallet.create({
        data: {
          userId: user.id,
          balance: 0,
          currency: "USD",
        },
      });
    }

    const verifyToken = jwt.sign(
      { purpose: "email_verify", userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    const baseUrl = process.env.NEXT_PUBLIC_CLIENT_URL || request.nextUrl.origin;
    const verifyUrl = `${baseUrl}/api/auth/verify?token=${encodeURIComponent(verifyToken)}`;

    const emailResult = await sendVerificationEmail({
      to: user.email,
      firstName: user.firstName,
      verifyUrl,
    });

    const token = signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    const response = NextResponse.json({
      verificationEmailSent: emailResult.sent,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    response.cookies.set("userRole", user.role, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
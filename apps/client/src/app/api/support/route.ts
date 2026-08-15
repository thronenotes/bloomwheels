import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@bloomwheels/database";
import { getAuthUser } from "@/lib/auth";
import { generateTicketNumber } from "@bloomwheels/shared";

export async function POST(request: NextRequest) {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { type, subject, description, bookingId, evidence } = await request.json();

    if (!type || !subject || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        ticketNumber: generateTicketNumber(),
        clientId: authUser.userId,
        bookingId,
        type,
        subject,
        description,
        evidence: evidence || [],
        status: "OPEN",
        priority: "MEDIUM",
      },
    });

    // Create initial message
    await prisma.message.create({
      data: {
        ticketId: ticket.id,
        senderId: authUser.userId,
        content: description,
      },
    });

    return NextResponse.json({ ticket });
  } catch (error) {
    console.error("Support ticket creation error:", error);
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const authUser = getAuthUser();
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const tickets = await prisma.supportTicket.findMany({
      where: { clientId: authUser.userId },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ tickets });
  } catch (error) {
    console.error("Support tickets fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 });
  }
}
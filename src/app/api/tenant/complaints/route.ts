import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { title, description, category, priority } = await req.json();
    if (!title || !description || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const tenant = await prisma.tenant.findFirst({
      where: { userId: session.user.id, status: "ACTIVE" },
    });
    if (!tenant) return NextResponse.json({ error: "No active tenancy" }, { status: 404 });

    const complaint = await prisma.complaint.create({
      data: {
        tenantId: tenant.id,
        title,
        description,
        category,
        priority: priority ?? "MEDIUM",
      },
    });

    return NextResponse.json(complaint, { status: 201 });
  } catch (error) {
    console.error("Complaint error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const tenant = await prisma.tenant.findFirst({
      where: { userId: session.user.id, status: "ACTIVE" },
    });
    if (!tenant) return NextResponse.json([]);

    const complaints = await prisma.complaint.findMany({
      where: { tenantId: tenant.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(complaints);
  } catch (error) {
    console.error("Get complaints error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

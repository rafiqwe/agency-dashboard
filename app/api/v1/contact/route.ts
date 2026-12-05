import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export const allowedOrigins = (process.env.CONTACT_ALLOWED_ORIGINS ?? "*")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

export function getCorsHeaders(request: NextRequest): Record<string, string> {
  const origin = request.headers.get("origin");
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };

  if (allowedOrigins.includes("*")) {
    headers["Access-Control-Allow-Origin"] = "*";
  } else if (origin && allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

export function json(
  request: NextRequest,
  body: unknown,
  status: number,
): NextResponse {
  return NextResponse.json(body, { status, headers: getCorsHeaders(request) });
}

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId)
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        { status: 401 },
      );

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!dbUser)
      return NextResponse.json(
        {
          message: "User not Found",
        },
        { status: 404 },
      );

    const contacts = await prisma.contact.findMany();
    return NextResponse.json({ contacts }, { status: 200 });
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

// CORS preflight
export async function OPTIONS(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (
    !allowedOrigins.includes("*") &&
    (!origin || !allowedOrigins.includes(origin))
  ) {
    return new NextResponse(null, { status: 403 });
  }
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(request),
  });
}

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");
    if (
      origin &&
      !allowedOrigins.includes("*") &&
      !allowedOrigins.includes(origin)
    ) {
      return json(request, { message: "Origin not allowed" }, 403);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json(request, { message: "Invalid JSON body" }, 400);
    }

    const {
      name,
      email,
      phone,
      projectDetails,
      companyName,
      budget,
      services,
      source,
      OnTermAgree,
    } = data ?? {};

    if (!name || !email || !phone || !projectDetails || !OnTermAgree)
      return json(
        request,
        {
          message:
            "Name, Email, Phone, Project Details and Terms agreement are required",
        },
        400,
      );

    const newContact = await prisma.contact.create({
      data: {
        name,
        email,
        phone,
        projectDetails,
        companyName: companyName ?? "",
        budget: budget ?? "",
        source: source ?? "Website Form",
        services: Array.isArray(services) ? services : [],
        OnTermAgree: Boolean(OnTermAgree),
      },
    });

    return json(request, { data: newContact }, 201);
  } catch (error) {
    console.error("Error from creating contact:", error);

    return json(request, { message: "Internal server error" }, 500);
  }
}

const ALLOWED_CONTACT_STATUSES = ["Processing", "Completed"] as const;

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId)
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        { status: 401 },
      );

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!dbUser)
      return NextResponse.json(
        {
          message: "User not Found",
        },
        { status: 404 },
      );

    let data: { id?: string; status?: string };
    try {
      data = await request.json();
    } catch {
      return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
    }

    const { id, status } = data ?? {};

    if (
      !id ||
      typeof id !== "string" ||
      !status ||
      !ALLOWED_CONTACT_STATUSES.includes(
        status as (typeof ALLOWED_CONTACT_STATUSES)[number],
      )
    ) {
      return NextResponse.json(
        { message: "Valid contact id and status are required" },
        { status: 400 },
      );
    }

    const isContactExits = await prisma.contact.findUnique({
      where: {
        id,
      },
    });

    if (!isContactExits) {
      return NextResponse.json(
        { message: "Contact Details not found" },
        { status: 404 },
      );
    }

    const updatedContact = await prisma.contact.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    return NextResponse.json(
      { message: "Contact status updated", data: updatedContact },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error from Change status", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

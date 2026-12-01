import { NextRequest, NextResponse } from "next/server";
import { allowedOrigins, json } from "../contact/route";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function GET() {
  try {
    // const { userId } = await auth();

    // if (!userId)
    //   return NextResponse.json(
    //     {
    //       message: "Unauthorize",
    //     },
    //     { status: 401 },
    //   );

    // const dbUser = await prisma.user.findUnique({
    //   where: { clerkId: userId },
    // });

    // if (!dbUser)
    //   return NextResponse.json(
    //     {
    //       message: "User not Found",
    //     },
    //     { status: 404 },
    //   );

    const subscribers = await prisma.subscriber.findMany();

    return NextResponse.json(
      {
        message: "Subscribers Found",
        data: subscribers,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error from getting Subscribe", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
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

    const { email, source } = data ?? {};

    if (!email)
      return json(
        request,
        {
          message: "Email are required",
        },
        400,
      );

    const newSubscriber = await prisma.subscriber.create({
      data: {
        email: email ?? "",
        source: source ?? "Landing Page",
      },
    });

    return json(request, { data: newSubscriber }, 201);
  } catch (error) {
    console.error("Error from creating contact:", error);

    return json(request, { message: "Internal server error" }, 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();
    const subscribeId = request.nextUrl.searchParams.get("subscribeId");

    // if (!userId)
    //   return NextResponse.json(
    //     {
    //       message: "Unauthorize",
    //     },
    //     { status: 401 },
    //   );

    // const dbUser = await prisma.user.findUnique({
    //   where: { clerkId: userId },
    // });

    // if (!dbUser)
    //   return NextResponse.json(
    //     {
    //       message: "User not Found",
    //     },
    //     { status: 404 },
    //   );

    if (!subscribeId)
      return NextResponse.json(
        { message: "Subscribers Id are required" },
        { status: 400 },
      );

    const isExits = await prisma.subscriber.findUnique({
      where: {
        id: subscribeId,
      },
      select: {
        id: true,
        email: true,
      },
    });

    if (!isExits)
      return NextResponse.json(
        {
          message: "Subscriber not Found",
        },
        { status: 404 },
      );

    const Deleted = await prisma.subscriber.delete({
      where: {
        id: isExits.id,
      },
    });

    return NextResponse.json(
      {
        message: "Delete successfully ",
        data: Deleted,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error from deleting subscribers :", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

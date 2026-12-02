
import { NextResponse } from "next/server";
import { unstable_rethrow } from "next/navigation";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";


export async function GET() {
  try {
    const { userId, isAuthenticated } = await auth();

    if (!isAuthenticated || !userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 },
      );
    }

    const user = await currentUser();

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 },
      );
    }

    const primaryEmailObj =
      user.emailAddresses.find(
        (email) => email.id === user.primaryEmailAddressId,
      ) ?? user.emailAddresses[0];

    const email = primaryEmailObj?.emailAddress;

    if (!email) {
      return NextResponse.json(
        { message: "User has no email address" },
        { status: 400 },
      );
    }

    const isVerified =
      primaryEmailObj?.verification?.status === "verified";

    const dbUser = await prisma.user.upsert({
      where: {
        clerkId: userId,
      },
      update: {},
      create: {
        clerkId: userId,
        name:
          [user.firstName, user.lastName].filter(Boolean).join(" ") ||
          user.username ||
          email,
        email,
        username: user.username ?? userId,
        isVerified,
        emailVerified: isVerified ? new Date() : null,
      },
    });

    return NextResponse.json({ dbUser }, { status: 200 });
  } catch (error) {
    unstable_rethrow(error);
    console.error("Auth route error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const user = await currentUser();

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    let dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
    });

    if (!dbUser) {
      const primaryEmailObj =
        user.emailAddresses.find((e) => e.id === user.primaryEmailAddressId) ??
        user.emailAddresses[0];
      const email = primaryEmailObj?.emailAddress;

      if (!email) {
        return NextResponse.json(
          { message: "User has no email address" },
          { status: 400 },
        );
      }

      const isVerified = primaryEmailObj?.verification?.status === "verified";

      dbUser = await prisma.user.create({
        data: {
          clerkId: user.id,
          name:
            [user.firstName, user.lastName].filter(Boolean).join(" ") ||
            user.username ||
            email,
          email,
          username: user.username ?? user.id,
          isVerified,
          emailVerified: isVerified ? new Date() : null,
        },
      });
    }

    return NextResponse.json({ dbUser }, { status: 200 });
  } catch (error) {
    console.error("Auth route error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

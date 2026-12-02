import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { BiLock } from "react-icons/bi";
import { SignUpForm } from "@/components/signup/SignUpForm";
import Button from "@/components/ui/Button";

async function SignUpGate() {
  const { userId } = await auth();

  // Signed-in users have no reason to see the signup page
  if (userId) {
    redirect("/dashboard");
  }

  return <SignUpForm />;
}

const Page = () => {
  return (
    <main>
      {/* <Suspense fallback={null}>
        <SignUpGate />
      </Suspense> */}
      <div className="min-h-screen w-full flex flex-col items-center justify-center gap-4 bg-white px-4 py-8 text-black">
        <h1 className="text-4xl capitalize font-semibold mb-2">
          Fuck You bitch 😎
        </h1>
        {/* <Link
          href="/login"
          className="inline-flex items-center justify-center bg-linear-to-b from-gray-700 to-gray-900 text-white font-medium px-6 py-2.5 rounded-xl shadow hover:brightness-105 transition text-sm"
        >
          Get lose
        </Link> */}
      </div>
    </main>
  );
};

export default Page;

import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignUpForm } from "@/components/signup/SignUpForm";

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
      <Suspense fallback={null}>
        <SignUpGate />
      </Suspense>
    </main>
  );
};

export default Page;

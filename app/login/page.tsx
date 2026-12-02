import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login/LoginForm";

async function LoginGate() {
  const { userId } = await auth();

  // Signed-in users have no reason to see the login page
  if (userId) {
    redirect("/dashboard");
  }

  return <LoginForm />;
}

const Page = () => {
  return (
    <main>
      <Suspense fallback={null}>
        <LoginGate />
      </Suspense>
    </main>
  );
};

export default Page;

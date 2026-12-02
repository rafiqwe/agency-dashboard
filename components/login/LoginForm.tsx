"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";
import { BiLock } from "react-icons/bi";
import { BsMailbox } from "react-icons/bs";
import { CgLogIn } from "react-icons/cg";
import axios from "axios";

const LoginForm = () => {
  const { signIn, fetchStatus } = useSignIn();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const { error: signInError } = await signIn.password({
        emailAddress: email,
        password,
      });

      if (signInError) {
        setError(
          signInError.longMessage ||
            signInError.message ||
            "Invalid email or password.",
        );
        return;
      }

      if (signIn.status === "complete") {
        const { error: finalizeError } = await signIn.finalize({
          navigate: async ({ session, decorateUrl }) => {
            if (session?.currentTask) {
              setError("Additional verification is required to sign in.");
              return;
            }

            const response = await axios.get("/api/v1/auth");
            console.log(response.data);

            const targetUrl = decorateUrl("/dashboard");
            if (targetUrl.startsWith("http")) {
              window.location.href = targetUrl;
            } else {
              router.push(targetUrl);
            }
          },
        });

        if (finalizeError) {
          setError(
            finalizeError.longMessage ||
              finalizeError.message ||
              "Could not complete sign in.",
          );
        }
      } else {
        setError("Additional verification steps are required to sign in.");
      }
    } catch {
      setError("Something went wrong while signing in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const loading = isSubmitting || fetchStatus === "fetching";

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white px-4 py-8 z-1">
      <form
        onSubmit={handleSignIn}
        className="w-full max-w-sm bg-linear-to-b from-sky-50/50 to-white rounded-3xl shadow-xl shadow-opacity-10 p-6 sm:p-8 flex flex-col items-center border border-blue-100 text-black"
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white mb-6 shadow-lg shadow-opacity-5">
          <CgLogIn className="w-7 h-7 text-black" />
        </div>
        <h2 className="text-2xl font-semibold mb-2 text-center">
          Sign in with email
        </h2>
        <p className="text-gray-500 text-sm mb-6 text-center">
          Sign in to access your agency dashboard.
        </p>
        <div className="w-full flex flex-col gap-3 mb-2">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <BsMailbox className="w-4 h-4" />
            </span>
            <input
              placeholder="Email"
              type="email"
              value={email}
              autoComplete="email"
              className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <BiLock className="w-4 h-4" />
            </span>
            <input
              placeholder="Password"
              type="password"
              value={password}
              autoComplete="current-password"
              className="w-full pl-10 pr-10 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && (
            <div className="w-full text-sm text-red-500 text-left">{error}</div>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-linear-to-b from-gray-700 to-gray-900 text-white font-medium py-2 rounded-xl shadow hover:brightness-105 cursor-pointer transition mb-4 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Signing in..." : "Get Enter"}
        </button>
        <p className="text-xs text-gray-500 text-center">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-medium text-black hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export { LoginForm };

"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSignUp } from "@clerk/nextjs";
import { BiLock, BiUser, BiKey, BiAt, BiPhone } from "react-icons/bi";
import { BsMailbox } from "react-icons/bs";
import { CgUserAdd } from "react-icons/cg";
import axios from "axios";

type Step = "form" | "verify-email" | "missing-fields";

const SignUpForm = () => {
  const { signUp, fetchStatus } = useSignUp();
  const router = useRouter();

  const [step, setStep] = useState<Step>("form");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [legalAccepted, setLegalAccepted] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const finalizeSignUp = async () => {
    const { error: finalizeError } = await signUp.finalize({
      navigate: async ({ session, decorateUrl }) => {
        if (session?.currentTask) {
          setError(
            `Additional account task required: ${session.currentTask.key}`
          );
          return;
        }

        await axios.get("/api/v1/auth");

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
          "Could not complete sign up."
      );
    }
  };

  const advanceSignUpState = async () => {
    if (signUp.status === "complete") {
      await finalizeSignUp();
      return;
    }

    const unverified = signUp.unverifiedFields ?? [];
    const missing = signUp.missingFields ?? [];

    if (unverified.includes("email_address")) {
      const { error: sendCodeError } =
        await signUp.verifications.sendEmailCode();

      if (sendCodeError) {
        setError(
          sendCodeError.longMessage ||
            sendCodeError.message ||
            "Could not send verification code."
        );
        return;
      }

      setStep("verify-email");
      return;
    }

    if (missing.length > 0) {
      setMissingFields(missing);
      setStep("missing-fields");
      return;
    }

    const details = [
      signUp.status ? `status: ${signUp.status}` : null,
      unverified.length > 0 ? `unverified: ${unverified.join(", ")}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    setError(
      details
        ? `Could not finish sign up (${details}). Check your Clerk Dashboard sign-up settings.`
        : "Could not finish sign up. Check your Clerk Dashboard sign-up settings."
    );
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const { error: signUpError } = await signUp.password({
        emailAddress: email,
        password,
        ...(firstName.trim() ? { firstName: firstName.trim() } : {}),
        ...(lastName.trim() ? { lastName: lastName.trim() } : {}),
      });

      if (signUpError) {
        setError(
          signUpError.longMessage ||
            signUpError.message ||
            "Could not create account."
        );
        return;
      }

      await advanceSignUpState();
    } catch {
      setError("Something went wrong while creating your account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!code.trim()) {
      setError("Please enter the verification code sent to your email.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const { error: verifyError } =
        await signUp.verifications.verifyEmailCode({
          code: code.trim(),
        });

      if (verifyError) {
        setError(
          verifyError.longMessage ||
            verifyError.message ||
            "Invalid verification code."
        );
        return;
      }

      if (signUp.status === "complete") {
        await finalizeSignUp();
        return;
      }

      const missing = signUp.missingFields ?? [];
      if (missing.length > 0) {
        setMissingFields(missing);
        setStep("missing-fields");
        return;
      }

      const unverified = signUp.unverifiedFields ?? [];
      const details = [
        signUp.status ? `status: ${signUp.status}` : null,
        unverified.length > 0 ? `unverified: ${unverified.join(", ")}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      setError(
        details
          ? `Additional steps required (${details}).`
          : "Additional verification steps are required."
      );
    } catch {
      setError("Something went wrong while verifying your email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMissingFieldsSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const updatePayload: {
        firstName?: string;
        lastName?: string;
        username?: string;
        phoneNumber?: string;
        legalAccepted?: boolean;
      } = {};

      if (missingFields.includes("first_name")) {
        updatePayload.firstName = firstName.trim();
      }
      if (missingFields.includes("last_name")) {
        updatePayload.lastName = lastName.trim();
      }
      if (missingFields.includes("username")) {
        updatePayload.username = username.trim();
      }
      if (missingFields.includes("phone_number")) {
        updatePayload.phoneNumber = phoneNumber.trim();
      }
      if (missingFields.includes("legal_accepted")) {
        updatePayload.legalAccepted = legalAccepted;
      }

      const { error: updateError } = await signUp.update(updatePayload);

      if (updateError) {
        setError(
          updateError.longMessage ||
            updateError.message ||
            "Could not save required fields."
        );
        return;
      }

      await advanceSignUpState();
    } catch {
      setError("Something went wrong while saving your details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    setError("");
    const { error: resendError } = await signUp.verifications.sendEmailCode();
    if (resendError) {
      setError(
        resendError.longMessage ||
          resendError.message ||
          "Could not resend verification code."
      );
    }
  };

  const loading = isSubmitting || fetchStatus === "fetching";

  if (step === "verify-email") {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-white px-4 py-8 z-1">
        <form
          onSubmit={handleVerifyCode}
          className="w-full max-w-sm bg-linear-to-b from-sky-50/50 to-white rounded-3xl shadow-xl shadow-opacity-10 p-6 sm:p-8 flex flex-col items-center border border-blue-100 text-black"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white mb-6 shadow-lg shadow-opacity-5">
            <BiKey className="w-7 h-7 text-black" />
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-center">
            Verify your email
          </h2>
          <p className="text-gray-500 text-sm mb-6 text-center">
            We sent a verification code to{" "}
            <span className="font-medium text-gray-800">{email}</span>.
          </p>
          <div className="w-full flex flex-col gap-3 mb-2">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <BiKey className="w-4 h-4" />
              </span>
              <input
                placeholder="Verification code"
                type="text"
                inputMode="numeric"
                value={code}
                autoComplete="one-time-code"
                className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            {error && (
              <div className="w-full text-sm text-red-500 text-left">
                {error}
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-linear-to-b from-gray-700 to-gray-900 text-white font-medium py-2 rounded-xl shadow hover:brightness-105 cursor-pointer transition mb-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Verifying..." : "Verify & Continue"}
          </button>
          <div className="flex items-center justify-between w-full text-xs text-gray-500 mt-1">
            <button
              type="button"
              onClick={handleResendCode}
              className="hover:text-black underline cursor-pointer"
            >
              Resend code
            </button>
            <button
              type="button"
              onClick={async () => {
                await signUp.reset();
                setStep("form");
                setCode("");
                setError("");
              }}
              className="hover:text-black underline cursor-pointer"
            >
              Change email
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (step === "missing-fields") {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-white px-4 py-8 z-1">
        <form
          onSubmit={handleMissingFieldsSubmit}
          className="w-full max-w-sm bg-linear-to-b from-sky-50/50 to-white rounded-3xl shadow-xl shadow-opacity-10 p-6 sm:p-8 flex flex-col items-center border border-blue-100 text-black"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white mb-6 shadow-lg shadow-opacity-5">
            <CgUserAdd className="w-7 h-7 text-black" />
          </div>
          <h2 className="text-2xl font-semibold mb-2 text-center">
            Complete your profile
          </h2>
          <p className="text-gray-500 text-sm mb-6 text-center">
            Please fill in the remaining required details to finish signing up.
          </p>
          <div className="w-full flex flex-col gap-3 mb-2">
            {missingFields.includes("username") && (
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <BiAt className="w-4 h-4" />
                </span>
                <input
                  placeholder="Username"
                  type="text"
                  value={username}
                  required
                  autoComplete="username"
                  className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            )}
            {missingFields.includes("first_name") && (
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <BiUser className="w-4 h-4" />
                </span>
                <input
                  placeholder="First name"
                  type="text"
                  value={firstName}
                  required
                  autoComplete="given-name"
                  className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
            )}
            {missingFields.includes("last_name") && (
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <BiUser className="w-4 h-4" />
                </span>
                <input
                  placeholder="Last name"
                  type="text"
                  value={lastName}
                  required
                  autoComplete="family-name"
                  className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            )}
            {missingFields.includes("phone_number") && (
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <BiPhone className="w-4 h-4" />
                </span>
                <input
                  placeholder="Phone number (e.g. +1234567890)"
                  type="tel"
                  value={phoneNumber}
                  required
                  autoComplete="tel"
                  className="w-full pl-10 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
            )}
            {missingFields.includes("legal_accepted") && (
              <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={legalAccepted}
                  required
                  onChange={(e) => setLegalAccepted(e.target.checked)}
                />
                <span>I agree to the Terms of Service and Privacy Policy</span>
              </label>
            )}
            {error && (
              <div className="w-full text-sm text-red-500 text-left">
                {error}
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-linear-to-b from-gray-700 to-gray-900 text-white font-medium py-2 rounded-xl shadow hover:brightness-105 cursor-pointer transition mb-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Finish Sign Up"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white px-4 py-8 z-1">
      <form
        onSubmit={handleSignUp}
        className="w-full max-w-sm bg-linear-to-b from-sky-50/50 to-white rounded-3xl shadow-xl shadow-opacity-10 p-6 sm:p-8 flex flex-col items-center border border-blue-100 text-black"
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white mb-6 shadow-lg shadow-opacity-5">
          <CgUserAdd className="w-7 h-7 text-black" />
        </div>
        <h2 className="text-2xl font-semibold mb-2 text-center">
          Create an account
        </h2>
        <p className="text-gray-500 text-sm mb-6 text-center">
          Sign up to start managing your agency dashboard.
        </p>
        <div className="w-full flex flex-col gap-3 mb-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <BiUser className="w-4 h-4" />
              </span>
              <input
                placeholder="First name"
                type="text"
                value={firstName}
                autoComplete="given-name"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="relative">
              <input
                placeholder="Last name"
                type="text"
                value={lastName}
                autoComplete="family-name"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>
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
              placeholder="Password (min 8 chars)"
              type="password"
              value={password}
              autoComplete="new-password"
              className="w-full pl-10 pr-10 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50 text-black text-sm"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && (
            <div className="w-full text-sm text-red-500 text-left">{error}</div>
          )}
        </div>
        <div id="clerk-captcha" />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-linear-to-b from-gray-700 to-gray-900 text-white font-medium py-2 rounded-xl shadow hover:brightness-105 cursor-pointer transition mb-4 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
        <p className="text-xs text-gray-500 text-center">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-black hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
};

export { SignUpForm };

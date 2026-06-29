"use client";

import { useSignUp } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { AuthValues, VerifyEmailValues } from "../types";

export function useSignUpFlow() {
  const { signUp, fetchStatus } = useSignUp();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleSignUp = async (values: AuthValues) => {
    setError(null);

    const { error: signUpError } = await signUp.create({
      emailAddress: values.email,
    });

    if (signUpError) {
      setError(signUpError.message || "Failed to sign up");
      return;
    }

    const { error: verificationError } = await signUp.verifications.sendEmailCode();

    if (verificationError) {
      setError(verificationError.message || "Failed to send verification code");
      return;
    }

    setNeedsVerification(true);
  };

  const handleVerification = async (values: VerifyEmailValues) => {
    setError(null);

    const { error: verifyError } = await signUp.verifications.verifyEmailCode({
      code: values.code,
    });

    if (verifyError) {
      setError(verifyError.message || "Failed to verify email");
      return;
    }

    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: async ({ decorateUrl }) => {
          const url = decorateUrl("/dashboard");
          if (url.startsWith("http")) {
            window.location.href = url;
          } else {
            router.push(url);
          }
        },
      });
    } else {
      setError("Verification incomplete. Please try again.");
    }
  };

  const handleGoogleSignUp = async () => {
    setError(null);
    const { error } = await signUp.sso({
      strategy: "oauth_google",
      redirectUrl: "/dashboard",
      redirectCallbackUrl: "/sso-callback",
    });
    
    if (error) {
      setError(error.message || "Failed to authenticate with Google");
    }
  };

  return {
    handleSignUp,
    handleVerification,
    handleGoogleSignUp,
    needsVerification,
    error,
    isLoading: fetchStatus === "fetching",
  };
}

"use client";

import { useSignIn } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { AuthValues, VerifyEmailValues } from "../types";

export function useSignInFlow() {
  const { signIn, fetchStatus } = useSignIn();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);

  const handleSignIn = async (values: AuthValues) => {
    setError(null);

    const { error: sendError } = await signIn.emailCode.sendCode({
      emailAddress: values.email,
    });

    if (sendError) {
      setError(sendError.message || "Failed to send verification code");
      return;
    }

    setNeedsVerification(true);
  };

  const handleVerification = async (values: VerifyEmailValues) => {
    setError(null);

    const { error: verifyError } = await signIn.emailCode.verifyCode({
      code: values.code,
    });

    if (verifyError) {
      setError(verifyError.message || "Failed to verify email");
      return;
    }

    if (signIn.status === "complete") {
      await signIn.finalize({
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
      console.warn("Uncompleted sign in status:", signIn.status);
      setError("Additional verification required. Flow not implemented.");
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    const { error } = await signIn.sso({
      strategy: "oauth_google",
      redirectUrl: "/dashboard",
      redirectCallbackUrl: "/sso-callback",
    });
    
    if (error) {
      setError(error.message || "Failed to authenticate with Google");
    }
  };

  return {
    handleSignIn,
    handleVerification,
    handleGoogleSignIn,
    needsVerification,
    error,
    isLoading: fetchStatus === "fetching",
  };
}

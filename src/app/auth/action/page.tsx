"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { verifyPasswordResetCode, confirmPasswordReset } from "firebase/auth";
import { auth } from "@/lib/firebase/clientApp";
import { FirebaseError } from "firebase/app";
import { SetPasswordFormData } from "@/lib/schemas/auth";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";
import { Message, MessageBanner } from "@/components/ui/MessageBanner";
import { AuthRedirectLink } from "@/components/ui/AuthRedirectLink";
import { Loader } from "@/components/ui/Loader";
import { Success } from "@/components/registration/Success";

type PageState = "verifying" | "form" | "error" | "success";

export default function AuthActionPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const mode = searchParams.get("mode");
  const oobCode = searchParams.get("oobCode");

  const [pageState, setPageState] = useState<PageState>("verifying");
  const [message, setMessage] = useState<Message>({ text: null, type: "info" });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!oobCode || !mode) {
      setMessage({
        text: "Invalid action link. Required parameters are missing.",
        type: "error",
      });
      setPageState("error");
      return;
    }

    if (mode === "resetPassword") {
      setIsLoading(true);
      verifyPasswordResetCode(auth, oobCode)
        .then((email) => {
          setVerifiedEmail(email);
          setPageState("form");
        })
        .catch((err) => {
          const firebaseError = err as FirebaseError;
          console.error("Error verifying password reset code:", firebaseError);
          if (firebaseError.code === "auth/invalid-action-code") {
            setMessage({
              text: "This password reset link is invalid or has expired. It might have already been used.",
              type: "error",
            });
          } else {
            setMessage({
              text: "An error occurred while verifying your request. Please try again later.",
              type: "error",
            });
          }
          setPageState("error");
        })
        .finally(() => setIsLoading(false));
    } else if (mode === "signIn") {
      // Redirect to complete-registration with all current query parameters
      const currentParams = searchParams.toString();
      router.push(`/complete-registration?${currentParams}`);
    } else {
      setMessage({ text: `Unsupported action: ${mode}.`, type: "error" });
      setPageState("error");
    }
  }, [mode, oobCode, router, searchParams]);

  const handleResetPasswordSubmit = async (
    passwordData: SetPasswordFormData
  ) => {
    if (!oobCode || !verifiedEmail) {
      setMessage({
        text: "Cannot reset password. Verification data is missing.",
        type: "error",
      });
      setPageState("error");
      return;
    }

    setMessage({ text: null, type: "info" });
    setIsLoading(true);

    try {
      await confirmPasswordReset(auth, oobCode, passwordData.password);
      setMessage({
        text: "Your password has been successfully reset!",
        type: "success",
      });
      setPageState("success");
    } catch (error) {
      console.error("Error resetting password:", error);
      setMessage({
        text: "Failed to reset password. Please try again.",
        type: "error",
      });
      setPageState("error");
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (pageState) {
      case "verifying":
        return <Loader text="Verifying link..." />;
      case "error":
        return (
          <AuthRedirectLink
            promptText="Need a new link?"
            linkText="Request a new password reset link"
            href="/forgot-password"
          />
        );
      case "success":
        return <Success text="Log in to your account" link="/login" />;
      case "form":
        return (
          <SetPasswordForm
            onSubmit={handleResetPasswordSubmit}
            isSubmitting={isLoading}
            submitButtonText="Reset Password"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen justify-center bg-white py-12 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="font-display mb-2 text-3xl font-extrabold italic text-violetblue">
            Reset Your Password
          </h1>
        </div>
        <div className="rounded-xl bg-apricot p-8 shadow-lg sm:px-10 space-y-6">
          {message && message.text && (
            <MessageBanner text={message.text} type={message.type} />
          )}
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

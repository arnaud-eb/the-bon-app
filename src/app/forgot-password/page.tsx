"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase/clientApp";
import { AuthRedirectLink } from "@/components/ui/AuthRedirectLink";
import { Message, MessageBanner } from "@/components/ui/MessageBanner";
import { EmailForm } from "@/components/auth/EmailForm";
import { buildAppUrl } from "@/lib/url-utils";

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState<Message>({
    text: "",
    type: "success",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleEmailSubmit = async (email: string) => {
    setMessage({ text: "", type: "success" });
    setIsLoading(true);

    try {
      const actionCodeSettings = {
        url: buildAppUrl("/login"),
      };

      await sendPasswordResetEmail(auth, email, actionCodeSettings);

      setMessage({
        text: "If an account with that email exists, we've sent you a password reset link. Please check your email (including spam folder) and follow the instructions to reset your password.",
        type: "success",
      });
      setIsSuccess(true);
    } catch (error) {
      console.error("Password reset error:", error);
      setMessage({
        text: "Could not send password reset email. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 flex justify-center">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="font-display text-violetblue italic text-3xl font-extrabold mb-2">
            Forgot Your Password?
          </h1>
          <p className="mt-2 text-center text-base text-bluepurple/90 font-light">
            No problem! Enter your email address below, and we&apos;ll send you
            a link to reset it.
          </p>
        </div>

        <div className="bg-apricot rounded-xl shadow-lg p-8 sm:px-10">
          <MessageBanner text={message.text} type={message.type} />
          {!isSuccess && (
            <EmailForm
              onSubmit={handleEmailSubmit}
              isLoading={isLoading}
              buttonText="Send Password Reset Link"
            />
          )}
          <AuthRedirectLink
            promptText="Ready to try again?"
            linkText="Back to Login"
            href="/login"
          />
        </div>
      </div>
    </div>
  );
}

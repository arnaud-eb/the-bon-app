"use client";

import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase/clientApp";
import Link from "next/link";
import { FirebaseError } from "firebase/app";
import { ForgotPasswordSchema } from "@/lib/schemas/auth";

import { Label } from "@/components/ui/Label";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { AlertCircle } from "lucide-react";
import { Spinner } from "@/components/ui/Spinner";

interface FormErrors {
  email?: string[];
  general?: string;
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    setFormErrors({});
    setIsLoading(true);

    const validationResult = ForgotPasswordSchema.safeParse({ email });

    if (!validationResult.success) {
      const errors: FormErrors = {};
      validationResult.error.errors.forEach((err) => {
        if (err.path[0] === "email") {
          errors.email = errors.email
            ? [...errors.email, err.message]
            : [err.message];
        }
      });
      setFormErrors(errors);
      setIsLoading(false);
      return;
    }

    const validatedEmail = validationResult.data.email;

    try {
      const actionCodeSettings = {
        url: `${window.location.origin}/login`,
        handleCodeInApp: true,
      };
      await sendPasswordResetEmail(auth, validatedEmail, actionCodeSettings);
      setMessage(
        "If an account exists for this email, a password reset link has been sent. Please check your inbox."
      );
      setEmail("");
    } catch (err) {
      const firebaseError = err as FirebaseError;
      console.error("Password reset error:", firebaseError);
      let generalError =
        "Could not send password reset email. Please try again later or contact support.";
      if (firebaseError.code === "auth/invalid-email") {
        generalError =
          "The email address is not valid or not found. Please check and try again.";
      } else if (firebaseError.code === "auth/user-not-found") {
        setMessage(
          "If an account exists for this email, a password reset link has been sent. Please check your inbox."
        );
        setEmail("");
        setIsLoading(false);
        return;
      } else {
        generalError = "An unexpected error occurred. Please try again.";
      }
      setFormErrors({ general: generalError });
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
          {!(message && !formErrors.general) && (
            <p className="mt-2 text-center text-sm text-bluepurple/90 font-light">
              No problem! Enter your email address below, and we&apos;ll send
              you a link to reset it.
            </p>
          )}
        </div>

        <div className="bg-apricot rounded-xl shadow-lg p-8 sm:px-10">
          {message && !formErrors.general ? (
            <div className="space-y-6 text-center">
              <p className="text-base font-light text-bluepurple/90 py-3">
                {message}
              </p>
              <Button
                onClick={() => {
                  setMessage("");
                  setFormErrors({});
                }}
                className="w-full bg-cerise-500 hover:bg-cerise-700 text-white font-flex py-3 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                Send Another Link
              </Button>
            </div>
          ) : (
            <>
              {formErrors.general && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  <span>{formErrors.general}</span>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div>
                  <Label
                    htmlFor="email"
                    className="font-display italic text-bluepurple text-lg"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (message) setMessage("");
                      if (formErrors.email || formErrors.general)
                        setFormErrors({});
                    }}
                    className={`mt-1 bg-white ${
                      formErrors.email ? "border-red-500" : "border-pinkmimi"
                    } focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90`}
                    placeholder="Enter your email address"
                    disabled={isLoading}
                  />
                  {formErrors.email &&
                    formErrors.email.map((errText, index) => (
                      <p key={index} className="mt-2 text-xs text-red-600">
                        {errText}
                      </p>
                    ))}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-cerise-500 hover:bg-cerise-700 text-white font-flex py-3 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  {isLoading ? (
                    <Spinner className="w-5 h-5" />
                  ) : (
                    "Send Password Reset Link"
                  )}
                </Button>
              </form>
            </>
          )}

          <div className="mt-6 text-center">
            <p className="text-bluepurple/90 font-light text-sm">
              Ready to try again?{" "}
              <Link
                href="/login"
                className="font-medium text-cerise-500 hover:text-cerise-700"
              >
                Back to Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

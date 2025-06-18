"use client";

import type React from "react";

import { FormEvent, useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { AuthRedirectLink } from "@/components/ui/AuthRedirectLink";
import { auth } from "@/lib/firebase/clientApp";
import { signInWithEmailAndPassword, AuthErrorCodes } from "firebase/auth";
import { useRouter, useSearchParams } from "next/navigation";
import { Spinner } from "@/components/ui/Spinner";
import { MessageBanner } from "@/components/ui/MessageBanner";
import { LoginSchema } from "@/lib/schemas/auth";
import FormInput from "@/components/ui/FormInput";

type FormErrors = {
  email?: string[];
  password?: string[];
};

// TODO: make it a server component with server action
export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const returnTo = searchParams.get("returnTo");

  useEffect(() => {
    const emailFromQuery = searchParams.get("email");
    if (emailFromQuery && emailFromQuery !== email) {
      setEmail(emailFromQuery);
    }
  }, [searchParams, email]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setFormErrors({});
    setIsLoading(true);

    const validationResult = LoginSchema.safeParse({ email, password });

    if (!validationResult.success) {
      const newErrors: FormErrors = {};
      validationResult.error.errors.forEach((err) => {
        const path = err.path[0] as keyof FormErrors;
        newErrors[path] = (newErrors[path] || []).concat(err.message);
      });
      setFormErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      await signInWithEmailAndPassword(
        auth,
        validationResult.data.email,
        validationResult.data.password
      );
      if (returnTo) {
        router.push(returnTo);
      }
    } catch (e) {
      const error = e as { code?: string };
      let errorMessage = "An unexpected error occurred. Please try again.";
      if (error.code === AuthErrorCodes.INVALID_LOGIN_CREDENTIALS) {
        errorMessage = "Invalid email or password. Please try again.";
      }
      setError(errorMessage);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4 flex justify-center">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="font-display text-violetblue italic text-3xl font-extrabold mb-2">
            Login
          </h1>
        </div>

        <div className="bg-apricot rounded-3xl shadow-lg p-8">
          <MessageBanner text={error} type="error" />

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <FormInput
              label="Email"
              name="email"
              type="email"
              value={email}
              handleChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
                if (formErrors.email)
                  setFormErrors((p) => ({ ...p, email: [] }));
              }}
              error={formErrors.email}
              placeholder="Enter your email address"
              labelClassName="text-lg"
              required
              disabled={isLoading}
            />

            <FormInput
              label="Password"
              name="password"
              type="password"
              value={password}
              handleChange={(e) => {
                setPassword(e.target.value);
                if (formErrors.password)
                  setFormErrors((p) => ({ ...p, password: [] }));
              }}
              error={formErrors.password}
              placeholder="••••••••"
              labelClassName="text-lg"
              required
              disabled={isLoading}
            />

            <Button
              type="submit"
              disabled={isLoading || !email || !password}
              className="w-full bg-cerise-500 hover:bg-cerise-800 text-white font-flex text-base py-3 rounded-lg transition-colors duration-200 flex items-center justify-center"
            >
              {isLoading ? <Spinner className="w-5 h-5 mr-2" /> : "Sign in"}
            </Button>
          </form>
          <AuthRedirectLink
            promptText="Don't have an account yet?"
            linkText="Apply"
            href="/apply"
          />
          <AuthRedirectLink
            promptText="Forgotten your password?"
            linkText="Reset password"
            href="/forgot-password"
            containerClassName="mt-4"
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import type React from "react";

import { FormEvent, useState } from "react";
import { AlertCircle } from "lucide-react";
import { Label } from "@/components/ui/Label";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { auth } from "@/lib/firebase/clientApp";
import { signInWithEmailAndPassword } from "firebase/auth";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

// TODO: make it a server component with server action
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      if (returnTo) {
        router.push(returnTo);
      }
    } catch (e) {
      setError((e as Error).message);
      console.error(e);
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
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label
                htmlFor="email"
                className="font-display italic text-bluepurple text-lg"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div>
              <Label
                htmlFor="password"
                className="font-display italic text-bluepurple text-lg"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
                placeholder="••••••••"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-cerise-500 hover:bg-cerise-800 text-white font-flex py-3 rounded-lg transition-colors duration-200"
            >
              Sign in
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-bluepurple/90 font-light text-sm">
              Don&apos;t have an account yet?{" "}
              <Link
                href="/apply"
                className="text-cerise-500 hover:text-cerise-700 font-medium"
              >
                Apply to join The Bond
              </Link>
            </p>
          </div>
          <div className="mt-4 text-center">
            <p className="text-bluepurple/90 font-light text-sm">
              Forgotten your password?{" "}
              <Link
                href="/forgot-password"
                className="text-cerise-500 hover:text-cerise-700 font-medium"
              >
                Reset password
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import {
  isSignInWithEmailLink,
  signInWithEmailLink,
  updatePassword,
  User,
  AuthErrorCodes,
  sendSignInLinkToEmail,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth } from "@/lib/firebase/clientApp";
import { SetPasswordFormData } from "@/lib/schemas/auth";
import { RegistrationContainer } from "@/components/registration/RegistrationContainer";
import { Loader } from "@/components/ui/Loader";
import { Success } from "@/components/registration/Success";
import { Message } from "@/components/ui/MessageBanner";
import { EmailForm } from "@/components/auth/EmailForm";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";

type RegistrationState =
  | "verifying"
  | "collectEmail"
  | "setPassword"
  | "success"
  | "error";

const Registration = () => {
  const [registrationState, setRegistrationState] =
    useState<RegistrationState>("verifying");
  const [message, setMessage] = useState<Message>({ text: null, type: "info" });
  const [title, setTitle] = useState<string>("");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signIn = useCallback(async (emailToSignIn: string, url: string) => {
    setIsLoading(true);
    setMessage({ text: null, type: "info" });
    try {
      const result = await signInWithEmailLink(auth, emailToSignIn, url);
      setCurrentUser(result.user);
      setTitle("Set Your Password");
      setRegistrationState("setPassword");
    } catch (error) {
      const firebaseError = error as FirebaseError;
      console.error("Error signing in with email link:", firebaseError);
      if (firebaseError.code === AuthErrorCodes.INVALID_OOB_CODE) {
        setTitle("");
        setMessage({
          text: "Invalid registration link. You can request a new link below.",
          type: "error",
        });
        setRegistrationState("error");
      } else {
        setTitle("Confirm Your Email");
        setMessage({
          text: "The email you entered does not seem to match our records for this link. Please check the email and try again.",
          type: "error",
        });
        setRegistrationState("collectEmail");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const url = window.location.href;
    if (isSignInWithEmailLink(auth, url)) {
      const storedEmail = window.localStorage.getItem("emailForSignIn");
      if (storedEmail) {
        signIn(storedEmail, url);
      } else {
        setTitle("Confirm Your Email");
        setRegistrationState("collectEmail");
      }
    } else {
      setTitle("");
      setMessage({
        text: "Invalid registration link. You can request a new link below.",
        type: "error",
      });
      setRegistrationState("error");
    }
  }, [signIn]);

  const handleEmailConfirm = async (email: string) => {
    window.localStorage.setItem("emailForSignIn", email);
    signIn(email, window.location.href);
  };

  const handlePasswordSetSubmit = async (passwordData: SetPasswordFormData) => {
    setIsLoading(true);
    if (!currentUser) {
      setTitle("");
      setMessage({
        text: "User session not found. You can request a new link below.",
        type: "error",
      });
      setRegistrationState("error");
      setIsLoading(false);
      return;
    }

    try {
      await updatePassword(currentUser, passwordData.password);
      setTitle("");
      setMessage({
        text: "You're all set! Your registration is complete and your password has been set.",
        type: "success",
      });
      setRegistrationState("success");
    } catch (error) {
      const firebaseError = error as FirebaseError;
      console.error("Password set error:", firebaseError);
      setMessage({
        text: "An unexpected error occurred. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendLink = async (email: string) => {
    if (!email) {
      setMessage({ text: "Please enter an email address.", type: "error" });
      return;
    }
    setIsLoading(true);
    setMessage({ text: null, type: "info" });
    const actionCodeSettings = {
      url: `${process.env.NEXT_PUBLIC_APP_URL}/complete-registration`,
      handleCodeInApp: true,
    };
    try {
      window.localStorage.setItem("emailForSignIn", email);
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      setMessage({
        text: "A new registration link has been sent. Please check your mailbox.",
        type: "success",
      });
    } catch (error) {
      const firebaseError = error as FirebaseError;
      console.error("Error resending link:", firebaseError);
      setMessage({
        text: "Failed to send a new link. Please try again.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RegistrationContainer title={title} message={message}>
      {registrationState === "verifying" && <Loader text="Verifying link..." />}
      {registrationState === "collectEmail" && (
        <EmailForm
          onSubmit={handleEmailConfirm}
          isLoading={isLoading}
          buttonText="Confirm Email"
        />
      )}
      {registrationState === "setPassword" && (
        <SetPasswordForm
          onSubmit={handlePasswordSetSubmit}
          isSubmitting={isLoading}
          submitButtonText="Set Password"
        />
      )}
      {registrationState === "success" && (
        <Success text="Check Out Our Events" link="/events" />
      )}
      {registrationState === "error" && (
        <EmailForm
          onSubmit={handleResendLink}
          isLoading={isLoading}
          buttonText="Send New Link"
        />
      )}
    </RegistrationContainer>
  );
};

export default Registration;

"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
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
import { getMessages, MainTitle, Mode } from "./helper/getMessages";

type SignInLinkHandlerState =
  | "verifying"
  | "collectEmail"
  | "setPassword"
  | "success"
  | "error"
  | "linkResent";

interface SignInLinkHandlerProps {
  mode: Mode;
  redirectUrl: string;
}

const SignInLinkHandler = ({ mode, redirectUrl }: SignInLinkHandlerProps) => {
  const [handlerState, setHandlerState] =
    useState<SignInLinkHandlerState>("verifying");
  const [message, setMessage] = useState<Message>({ text: null, type: "info" });
  const [mainTitle, setMainTitle] = useState<MainTitle>(
    getMessages(mode)?.mainTitle || ""
  );
  const [subtitle, setSubtitle] = useState<string>("");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const messages = useMemo(() => getMessages(mode), [mode]);

  const signIn = useCallback(
    async (emailToSignIn: string, url: string) => {
      setIsLoading(true);
      setMessage({ text: null, type: "info" });
      try {
        const result = await signInWithEmailLink(auth, emailToSignIn, url);
        setCurrentUser(result.user);
        setSubtitle(messages.setPassword);
        setHandlerState("setPassword");
      } catch (error) {
        const firebaseError = error as FirebaseError;
        console.error("Error signing in with email link:", firebaseError);
        if (firebaseError.code === AuthErrorCodes.INVALID_OOB_CODE) {
          setSubtitle("");
          setMessage({
            text: messages.invalidLink,
            type: "error",
          });
          setHandlerState("error");
        } else {
          setSubtitle(messages.confirmEmail);
          setMessage({
            text: messages.emailMismatch,
            type: "error",
          });
          setHandlerState("collectEmail");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [messages]
  );

  useEffect(() => {
    setMainTitle(messages.mainTitle);
    const url = window.location.href;
    if (isSignInWithEmailLink(auth, url)) {
      const storedEmail = window.localStorage.getItem("emailForSignIn");
      if (storedEmail) {
        signIn(storedEmail, url);
      } else {
        setSubtitle(messages.confirmEmail);
        setHandlerState("collectEmail");
      }
    } else {
      setSubtitle("");
      setMessage({
        text: messages.invalidLink,
        type: "error",
      });
      setHandlerState("error");
    }
  }, [signIn, messages]);

  const handleEmailConfirm = async (email: string) => {
    window.localStorage.setItem("emailForSignIn", email);
    signIn(email, window.location.href);
  };

  const handlePasswordSetSubmit = async (passwordData: SetPasswordFormData) => {
    setIsLoading(true);
    if (!currentUser) {
      setSubtitle("");
      setMessage({
        text: "User session not found. You can request a new link below.",
        type: "error",
      });
      setHandlerState("error");
      setIsLoading(false);
      return;
    }

    try {
      await updatePassword(currentUser, passwordData.password);
      setSubtitle("");
      setMessage({
        text: messages.success,
        type: "success",
      });
      setHandlerState("success");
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
      url: redirectUrl,
      handleCodeInApp: true,
    };

    try {
      window.localStorage.setItem("emailForSignIn", email);
      await sendSignInLinkToEmail(auth, email, actionCodeSettings);
      setSubtitle("");
      setMessage({
        text: messages.resendSuccess,
        type: "success",
      });
      setHandlerState("linkResent");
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
    <RegistrationContainer
      mainTitle={mainTitle}
      subtitle={subtitle}
      message={message}
    >
      {handlerState === "verifying" && <Loader text="Verifying link..." />}
      {handlerState === "collectEmail" && (
        <EmailForm
          onSubmit={handleEmailConfirm}
          isLoading={isLoading}
          buttonText="Confirm Email"
        />
      )}
      {handlerState === "setPassword" && (
        <SetPasswordForm
          onSubmit={handlePasswordSetSubmit}
          isSubmitting={isLoading}
          submitButtonText={messages.setPasswordButton}
        />
      )}
      {handlerState === "success" && (
        <Success text="Check Out Our Events" link="/events" />
      )}
      {handlerState === "error" && (
        <EmailForm
          onSubmit={handleResendLink}
          isLoading={isLoading}
          buttonText={messages.resendButton}
        />
      )}
    </RegistrationContainer>
  );
};

export default SignInLinkHandler;

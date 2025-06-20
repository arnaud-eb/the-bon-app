import React from "react";
import { Message, MessageBanner } from "../ui/MessageBanner";
import { MainTitle } from "../auth/helper/getMessages";

interface RegistrationContainerProps {
  children: React.ReactNode;
  mainTitle: MainTitle;
  subtitle: string;
  message: Message;
}

export const RegistrationContainer = ({
  children,
  mainTitle,
  subtitle,
  message,
}: RegistrationContainerProps) => {
  return (
    <div className="flex min-h-screen justify-center bg-white py-12 px-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="font-display mb-2 text-3xl font-extrabold italic text-violetblue">
            {mainTitle}
          </h1>
        </div>
        <div className="rounded-xl bg-apricot p-8 shadow-lg sm:px-10 space-y-6">
          {message && message.text && (
            <MessageBanner text={message.text} type={message.type} />
          )}
          {subtitle && (
            <h2 className="text-center text-2xl font-display font-bold italic text-bluepurple">
              {subtitle}
            </h2>
          )}
          {children}
        </div>
      </div>
    </div>
  );
};

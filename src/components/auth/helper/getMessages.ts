export type Mode = "registration" | "password-reset";

export type MainTitle = "Complete Your Registration" | "Reset Your Password";
type InvalidLink =
  | "Invalid registration link. You can request a new link below."
  | "Invalid password reset link. You can request a new link below.";
type EmailMismatch =
  "The email you entered does not seem to match our records for this link. Please check the email and try again.";
type ConfirmEmail = "Confirm Your Email";
type SetPassword = "Set Your Password" | "";
type Success =
  | "Your password has been successfully set!"
  | "Your password has been successfully reset!";
type ResendSuccess =
  | "A new registration link has been sent. Please check your mailbox."
  | "A new password reset link has been sent. Please check your mailbox.";
type ResendButton = "Send New Link" | "Send New Reset Link";
type SetPasswordButton = "Set Password" | "Reset Password";

type Messages = {
  mainTitle: MainTitle;
  invalidLink: InvalidLink;
  emailMismatch: EmailMismatch;
  confirmEmail: ConfirmEmail;
  setPassword: SetPassword;
  success: Success;
  resendSuccess: ResendSuccess;
  resendButton: ResendButton;
  setPasswordButton: SetPasswordButton;
};

export function getMessages(mode: Mode): Messages {
  if (mode === "registration") {
    return {
      mainTitle: "Complete Your Registration",
      invalidLink:
        "Invalid registration link. You can request a new link below.",
      emailMismatch:
        "The email you entered does not seem to match our records for this link. Please check the email and try again.",
      confirmEmail: "Confirm Your Email",
      setPassword: "Set Your Password",
      success: "Your password has been successfully set!",
      resendSuccess:
        "A new registration link has been sent. Please check your mailbox.",
      resendButton: "Send New Link",
      setPasswordButton: "Set Password",
    };
  } else {
    return {
      mainTitle: "Reset Your Password",
      invalidLink:
        "Invalid password reset link. You can request a new link below.",
      emailMismatch:
        "The email you entered does not seem to match our records for this link. Please check the email and try again.",
      confirmEmail: "Confirm Your Email",
      setPassword: "",
      success: "Your password has been successfully reset!",
      resendSuccess:
        "A new password reset link has been sent. Please check your mailbox.",
      resendButton: "Send New Reset Link",
      setPasswordButton: "Reset Password",
    };
  }
}

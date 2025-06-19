import { describe, it, expect } from "vitest";
import { getMessages } from "./getMessages";

describe("getMessages", () => {
  describe("registration mode", () => {
    const messages = getMessages("registration");

    it("should return correct main title", () => {
      expect(messages.mainTitle).toBe("Complete Your Registration");
    });

    it("should return correct invalid link message", () => {
      expect(messages.invalidLink).toBe(
        "Invalid registration link. You can request a new link below."
      );
    });

    it("should return correct email mismatch message", () => {
      expect(messages.emailMismatch).toBe(
        "The email you entered does not seem to match our records for this link. Please check the email and try again."
      );
    });

    it("should return correct confirm email message", () => {
      expect(messages.confirmEmail).toBe("Confirm Your Email");
    });

    it("should return correct set password message", () => {
      expect(messages.setPassword).toBe("Set Your Password");
    });

    it("should return correct success message", () => {
      expect(messages.success).toBe("Your password has been successfully set!");
    });

    it("should return correct resend success message", () => {
      expect(messages.resendSuccess).toBe(
        "A new registration link has been sent. Please check your mailbox."
      );
    });

    it("should return correct resend button text", () => {
      expect(messages.resendButton).toBe("Send New Link");
    });

    it("should return correct set password button text", () => {
      expect(messages.setPasswordButton).toBe("Set Password");
    });
  });

  describe("password-reset mode", () => {
    const messages = getMessages("password-reset");

    it("should return correct main title", () => {
      expect(messages.mainTitle).toBe("Reset Your Password");
    });

    it("should return correct invalid link message", () => {
      expect(messages.invalidLink).toBe(
        "Invalid password reset link. You can request a new link below."
      );
    });

    it("should return correct email mismatch message", () => {
      expect(messages.emailMismatch).toBe(
        "The email you entered does not seem to match our records for this link. Please check the email and try again."
      );
    });

    it("should return correct confirm email message", () => {
      expect(messages.confirmEmail).toBe("Confirm Your Email");
    });

    it("should return correct set password message", () => {
      expect(messages.setPassword).toBe("");
    });

    it("should return correct success message", () => {
      expect(messages.success).toBe(
        "Your password has been successfully reset!"
      );
    });

    it("should return correct resend success message", () => {
      expect(messages.resendSuccess).toBe(
        "A new password reset link has been sent. Please check your mailbox."
      );
    });

    it("should return correct resend button text", () => {
      expect(messages.resendButton).toBe("Send New Reset Link");
    });

    it("should return correct set password button text", () => {
      expect(messages.setPasswordButton).toBe("Reset Password");
    });
  });

  describe("message consistency", () => {
    const registrationMessages = getMessages("registration");
    const passwordResetMessages = getMessages("password-reset");

    it("should have same email mismatch message for both modes", () => {
      expect(registrationMessages.emailMismatch).toBe(
        passwordResetMessages.emailMismatch
      );
    });

    it("should have same confirm email message for both modes", () => {
      expect(registrationMessages.confirmEmail).toBe(
        passwordResetMessages.confirmEmail
      );
    });

    it("should have different success messages for each mode", () => {
      expect(registrationMessages.success).not.toBe(
        passwordResetMessages.success
      );
    });

    it("should have different main titles", () => {
      expect(registrationMessages.mainTitle).not.toBe(
        passwordResetMessages.mainTitle
      );
    });

    it("should have different invalid link messages", () => {
      expect(registrationMessages.invalidLink).not.toBe(
        passwordResetMessages.invalidLink
      );
    });

    it("should have different set password messages", () => {
      expect(registrationMessages.setPassword).not.toBe(
        passwordResetMessages.setPassword
      );
    });

    it("should have different resend success messages", () => {
      expect(registrationMessages.resendSuccess).not.toBe(
        passwordResetMessages.resendSuccess
      );
    });

    it("should have different button texts", () => {
      expect(registrationMessages.resendButton).not.toBe(
        passwordResetMessages.resendButton
      );
      expect(registrationMessages.setPasswordButton).not.toBe(
        passwordResetMessages.setPasswordButton
      );
    });
  });
});

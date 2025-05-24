import "server-only";
import sgMail, { MailDataRequired } from "@sendgrid/mail";
import { ZodError } from "zod";
import { emailSchema, fromEmailSchema } from "../schemas/emailSchema";

// Define SendGrid error type with more detailed structure
interface SendGridError extends Error {
  code: number;
  response?: {
    body: {
      errors?: Array<{
        message: string;
        field?: string;
        help?: string;
      }>;
    };
  };
}

// Abstract interface for email services
interface EmailService {
  sendEmail(options: EmailOptions): Promise<boolean>;
}

// Common email structure across different providers
interface EmailOptions {
  to: string | string[];
  from?:
    | "info@thebond.lu"
    | { email: "info@thebond.lu"; name: "The Bond Crew" };
  subject: string;
  text: string;
  html: string;
}

// SendGrid implementation
export class SendGridEmailService implements EmailService {
  private readonly defaultFrom = {
    email: process.env.SENDGRID_FROM_EMAIL || "info@thebond.lu",
    name: "The Bond Crew",
  };

  // private readonly isDevelopment = process.env.NODE_ENV === "development";
  private readonly isDevelopment = true;

  private debugLog(message: string, data?: unknown) {
    if (this.isDevelopment) {
      if (data) {
        console.log(`[Dev] Email Service: ${message}:`, data);
      } else {
        console.log(`[Dev] Email Service: ${message}`);
      }
    }
  }

  constructor() {
    const apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
      throw new Error(
        "SENDGRID_API_KEY is not set. Email service cannot be initialized."
      );
    }
    sgMail.setApiKey(apiKey);
  }

  private validateEmailOptions(options: EmailOptions): void {
    try {
      // Validate 'to' field(s)
      const toEmails = Array.isArray(options.to) ? options.to : [options.to];
      toEmails.forEach((email) => emailSchema.parse(email));

      // Validate 'from' field if provided
      if (options.from) {
        fromEmailSchema.parse(options.from);
      }

      // Validate required fields
      if (!options.subject?.trim()) {
        throw new Error("Email subject is required");
      }
      if (!options.text?.trim()) {
        throw new Error("Email text content is required");
      }
      if (!options.html?.trim()) {
        throw new Error("Email HTML content is required");
      }
    } catch (error) {
      if (error instanceof ZodError) {
        throw new Error(`Validation error: ${error.errors[0]?.message}`);
      }
      throw error;
    }
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      // Validate input only in development
      this.validateEmailOptions(options);

      // Log sandbox mode status only in development
      if (this.isDevelopment) {
        this.debugLog(
          "⚠️ Running in development mode - emails will be simulated but not delivered"
        );
        this.debugLog("To send real emails, set NODE_ENV to 'production'");
      }

      const msg: MailDataRequired = {
        to: options.to,
        from: options.from || this.defaultFrom,
        subject: options.subject,
        content: [
          { type: "text/plain", value: options.text },
          { type: "text/html", value: options.html },
        ],
        trackingSettings: {
          clickTracking: { enable: true },
          openTracking: { enable: true },
        },
        mailSettings: {
          sandboxMode: {
            // enable: this.isDevelopment,
            enable: false,
          },
        },
      };

      const [response] = await sgMail.send(msg);

      // Log success only in development
      this.debugLog(
        `Email ${this.isDevelopment ? "simulated" : "sent"} successfully`,
        {
          to: options.to,
          subject: options.subject,
          statusCode: response.statusCode,
          environment: process.env.NODE_ENV,
          sandboxMode: this.isDevelopment,
        }
      );

      return true;
    } catch (error) {
      // Always log errors, but with different detail levels based on environment
      if (error && typeof error === "object" && "code" in error) {
        const sgError = error as SendGridError;
        if (this.isDevelopment) {
          console.error("SendGrid API Error:", {
            code: sgError.code,
            message: sgError.message,
            details: sgError.response?.body?.errors?.map((err) => ({
              message: err.message,
              field: err.field,
              help: err.help,
            })),
            fullError: JSON.stringify(error, null, 2),
          });
        } else {
          console.error("SendGrid API Error:", sgError.message);
        }
      } else if (error instanceof Error) {
        console.error(
          "Email Service Error:",
          this.isDevelopment
            ? {
                message: error.message,
                stack: error.stack,
              }
            : error.message
        );
      } else {
        console.error(
          "Unknown Error:",
          this.isDevelopment ? error : "An unknown error occurred"
        );
      }

      // Rethrow validation errors
      if (error instanceof Error && error.message.startsWith("Invalid")) {
        throw error;
      }

      return false;
    }
  }
}

// Singleton instance
let emailServiceInstance: EmailService | null = null;

// Factory to get the current email service implementation
export function getEmailService(): EmailService {
  if (!emailServiceInstance) {
    emailServiceInstance = new SendGridEmailService();
  }
  return emailServiceInstance;
}

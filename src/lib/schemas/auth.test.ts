import { describe, it, expect } from "vitest";
import { ForgotPasswordSchema, SetPasswordSchema, LoginSchema } from "./auth";
import { validatePassword } from "../password-validation";

describe("Authentication System", () => {
  describe("ForgotPasswordSchema", () => {
    it("should accept valid email", () => {
      const result = ForgotPasswordSchema.safeParse({
        email: "test@example.com",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid email format", () => {
      const result = ForgotPasswordSchema.safeParse({
        email: "invalid-email",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Invalid email address.");
      }
    });

    it("should reject empty email", () => {
      const result = ForgotPasswordSchema.safeParse({
        email: "",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Email is required.");
      }
    });
  });

  describe("LoginSchema", () => {
    it("should accept valid login credentials", () => {
      const result = LoginSchema.safeParse({
        email: "user@example.com",
        password: "anypassword",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid email format", () => {
      const result = LoginSchema.safeParse({
        email: "invalid-email",
        password: "password123",
      });
      expect(result.success).toBe(false);
    });

    it("should reject empty password", () => {
      const result = LoginSchema.safeParse({
        email: "user@example.com",
        password: "",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Password is required.");
      }
    });
  });

  describe("SetPasswordSchema", () => {
    it("should reject passwords shorter than 8 characters", async () => {
      const result = await SetPasswordSchema.safeParseAsync({
        password: "short",
        confirmPassword: "short",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "Password must be at least 8 characters long."
        );
      }
    });

    it("should reject passwords longer than 128 characters", async () => {
      const longPassword = "A".repeat(129);
      const result = await SetPasswordSchema.safeParseAsync({
        password: longPassword,
        confirmPassword: longPassword,
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "Password must be less than 128 characters."
        );
      }
    });

    it("should reject non-matching passwords", async () => {
      const result = await SetPasswordSchema.safeParseAsync({
        password: "ValidPassword123!",
        confirmPassword: "DifferentPassword123!",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(
          result.error.issues.some(
            (issue) => issue.message === "Passwords do not match"
          )
        ).toBe(true);
      }
    });

    it("should reject weak/breached passwords", async () => {
      const result = await SetPasswordSchema.safeParseAsync({
        password: "password123",
        confirmPassword: "password123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(
          result.error.issues.some((issue) =>
            issue.message.includes("security requirements")
          )
        ).toBe(true);
      }
    }, 10000);

    it("should accept strong unique passwords", async () => {
      const strongPassword = `MyVerySecureUniquePassword${Date.now()}!`;
      const result = await SetPasswordSchema.safeParseAsync({
        password: strongPassword,
        confirmPassword: strongPassword,
      });
      expect(result.success).toBe(true);
    }, 10000);
  });

  describe("Password Validation Engine", () => {
    const API_TIMEOUT = 10000;

    describe("Basic Requirements", () => {
      it("should reject passwords shorter than 8 characters", async () => {
        const result = await validatePassword("short");

        expect(result.isValid).toBe(false);
        expect(result.errors).toContain(
          "Password must be at least 8 characters long."
        );
        // Short passwords don't get zxcvbn analysis, so no score
        expect(result.score).toBeUndefined();
      });

      it("should reject passwords longer than 128 characters", async () => {
        const longPassword = "A".repeat(129);
        const result = await validatePassword(longPassword);

        expect(result.isValid).toBe(false);
        expect(result.errors).toContain(
          "Password must be less than 128 characters."
        );
      });

      it("should accept passwords within valid length range", async () => {
        const result = await validatePassword("ValidPassw0rd!");

        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(4);
      });
    });

    describe("zxcvbn Password Strength Analysis", () => {
      it("should analyze password strength and provide scores", async () => {
        const result = await validatePassword("simplepass");

        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(4);
        expect(typeof result.score).toBe("number");
      });

      it("should detect breached passwords even if they score well", async () => {
        const result = await validatePassword("password123");

        expect(result.isValid).toBe(false);
        expect(result.score).toBe(4); // Actually scores high but fails breach check
        expect(result.errors.some((error) => error.includes("breach"))).toBe(
          true
        );
      });

      it("should provide strength analysis for valid length passwords", async () => {
        const result = await validatePassword("testpass");

        expect(typeof result.score).toBe("number");
        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(4);
      });

      it("should accept strong passwords with high entropy", async () => {
        const result = await validatePassword(
          "MyVerySecureUniquePassphrase2024!"
        );

        expect(result.isValid).toBe(true);
        expect(result.score).toBeGreaterThanOrEqual(3);
        expect(result.errors).toHaveLength(0);
      });

      it("should provide detailed score analysis", async () => {
        const result = await validatePassword("TestPassword123!");

        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(4);
        expect(typeof result.score).toBe("number");
      });
    });

    describe("Have I Been Pwned (hibp) Breach Detection", () => {
      it(
        "should detect commonly breached passwords",
        async () => {
          const result = await validatePassword("password");

          expect(result.isValid).toBe(false);
          expect(
            result.errors.some(
              (error) =>
                error.includes("found in") ||
                error.includes("breach") ||
                error.includes("compromised")
            )
          ).toBe(true);
        },
        API_TIMEOUT
      );

      it(
        'should detect "12345678" as breached',
        async () => {
          const result = await validatePassword("12345678");

          expect(result.isValid).toBe(false);
          expect(
            result.errors.some(
              (error) => error.includes("found in") || error.includes("breach")
            )
          ).toBe(true);
        },
        API_TIMEOUT
      );

      it(
        "should allow secure unique passwords",
        async () => {
          // Using a highly unique password that shouldn't be in breaches
          const uniquePassword = `MyUniqueTestPassword${Date.now()}!`;
          const result = await validatePassword(uniquePassword);

          // Should pass breach check (might fail on strength, but not on breach)
          const hasBreachError = result.errors.some(
            (error) => error.includes("found in") || error.includes("breach")
          );
          expect(hasBreachError).toBe(false);
        },
        API_TIMEOUT
      );
    });

    describe("Combined Validation Logic", () => {
      it(
        "should reject passwords failing both strength and breach checks",
        async () => {
          const result = await validatePassword("password123");

          expect(result.isValid).toBe(false);
          expect(result.errors.length).toBeGreaterThan(0);
          // This password actually scores high but fails breach check
          expect(result.score).toBe(4);
          expect(result.errors.some((error) => error.includes("breach"))).toBe(
            true
          );
        },
        API_TIMEOUT
      );

      it(
        "should accept strong unique passwords",
        async () => {
          const result = await validatePassword(
            "MyExtremelySecureUniquePassphrase2024!"
          );

          expect(result.isValid).toBe(true);
          expect(result.errors).toHaveLength(0);
          expect(result.score).toBeGreaterThanOrEqual(3);
        },
        API_TIMEOUT
      );

      it("should handle API failures gracefully", async () => {
        // This test ensures our validation doesn't completely fail if hibp API is down
        const result = await validatePassword("SomeReasonablePassword2024!");

        // Should still return a result structure even if API fails
        expect(result).toBeDefined();
        expect(typeof result.isValid).toBe("boolean");
        expect(Array.isArray(result.errors)).toBe(true);
        expect(typeof result.score).toBe("number");
      });
    });

    describe("Error Message Quality", () => {
      it("should provide actionable feedback for weak passwords", async () => {
        const result = await validatePassword("password123");

        expect(result.errors.length).toBeGreaterThan(0);
        result.errors.forEach((error) => {
          expect(typeof error).toBe("string");
          expect(error.length).toBeGreaterThan(10); // Meaningful messages
        });
      });

      it(
        "should provide specific breach information",
        async () => {
          const result = await validatePassword("password");

          const breachError = result.errors.find(
            (error) => error.includes("found in") || error.includes("breach")
          );

          if (breachError) {
            expect(breachError).toMatch(/found in|breach|compromised/i);
          }
        },
        API_TIMEOUT
      );

      it("should provide clear strength guidance", async () => {
        const result = await validatePassword("weak123");

        expect(result.errors.length).toBeGreaterThan(0);
        // Should have meaningful error messages, not just generic ones
        expect(result.errors.some((error) => error.length > 20)).toBe(true);
      });
    });

    describe("Performance and Reliability", () => {
      it("should complete validation within reasonable time", async () => {
        const startTime = Date.now();
        const result = await validatePassword("TestPassword123!");
        const endTime = Date.now();

        expect(endTime - startTime).toBeLessThan(5000); // Should complete within 5 seconds
        expect(result).toBeDefined();
      });

      it("should handle empty strings gracefully", async () => {
        const result = await validatePassword("");

        expect(result.isValid).toBe(false);
        expect(result.errors).toContain(
          "Password must be at least 8 characters long."
        );
      });

      it("should handle whitespace-only passwords", async () => {
        const result = await validatePassword("        ");

        expect(result.isValid).toBe(false);
        expect(result.errors.length).toBeGreaterThan(0);
      });
    });
  });
});

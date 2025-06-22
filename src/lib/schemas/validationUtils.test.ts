import { describe, it, expect } from "vitest";
import { getErrorMessage } from "./validationUtils";

describe("getErrorMessage", () => {
  describe("single field overload", () => {
    it("should return the first error message from an array", () => {
      const error = ["First error", "Second error", "Third error"];
      expect(getErrorMessage(error)).toBe("First error");
    });

    it("should return the single error message from a string", () => {
      const error = "Single error message";
      expect(getErrorMessage(error)).toBe("Single error message");
    });

    it("should return undefined for an empty array", () => {
      const error: string[] = [];
      expect(getErrorMessage(error)).toBeUndefined();
    });

    it("should return undefined for undefined input", () => {
      expect(getErrorMessage(undefined)).toBeUndefined();
    });

    it("should return undefined for null input", () => {
      // @ts-expect-error - testing runtime behavior
      expect(getErrorMessage(null)).toBeUndefined();
    });

    it("should return undefined for non-string, non-array input", () => {
      // @ts-expect-error - testing runtime behavior
      expect(getErrorMessage(123)).toBeUndefined();
      // @ts-expect-error - testing runtime behavior
      expect(getErrorMessage({})).toBeUndefined();
      // @ts-expect-error - testing runtime behavior
      expect(getErrorMessage(true)).toBeUndefined();
    });

    it("should handle array with empty string", () => {
      const error = [""];
      expect(getErrorMessage(error)).toBe("");
    });

    it("should handle array with mixed content", () => {
      const error = ["Valid error", "", "Another error"];
      expect(getErrorMessage(error)).toBe("Valid error");
    });
  });

  describe("multiple fields overload", () => {
    it("should extract error messages for multiple fields", () => {
      const errors = {
        firstName: ["First name is required"],
        email: "Invalid email format",
        age: undefined,
        phone: [],
      };
      const fields = ["firstName", "email", "age", "phone"] as const;

      const result = getErrorMessage(errors, fields);

      expect(result).toEqual({
        firstName: "First name is required",
        email: "Invalid email format",
        age: undefined,
        phone: undefined,
      });
    });

    it("should handle empty fields array", () => {
      const errors = {
        firstName: ["Some error"],
      };
      const fields: string[] = [];

      const result = getErrorMessage(errors, fields);

      expect(result).toEqual({});
    });

    it("should handle fields not present in errors object", () => {
      const errors = {
        firstName: ["First name error"],
      };
      const fields = ["firstName", "lastName", "email"] as const;

      const result = getErrorMessage(errors, fields);

      expect(result).toEqual({
        firstName: "First name error",
        lastName: undefined,
        email: undefined,
      });
    });

    it("should handle empty errors object", () => {
      const errors = {};
      const fields = ["firstName", "email"] as const;

      const result = getErrorMessage(errors, fields);

      expect(result).toEqual({
        firstName: undefined,
        email: undefined,
      });
    });

    it("should maintain type safety with const assertions", () => {
      const errors = {
        privacyPolicyConsent: ["Privacy policy must be accepted"],
        marketingConsent: undefined,
      };
      const fields = ["privacyPolicyConsent", "marketingConsent"] as const;

      const result = getErrorMessage(errors, fields);

      // TypeScript should infer the correct return type
      expect(result.privacyPolicyConsent).toBe(
        "Privacy policy must be accepted"
      );
      expect(result.marketingConsent).toBeUndefined();
    });

    it("should handle complex nested error scenarios", () => {
      const errors = {
        field1: ["Error 1", "Error 2"],
        field2: "Single error",
        field3: [],
        field4: [""],
        field5: undefined,
      };
      const fields = [
        "field1",
        "field2",
        "field3",
        "field4",
        "field5",
      ] as const;

      const result = getErrorMessage(errors, fields);

      expect(result).toEqual({
        field1: "Error 1",
        field2: "Single error",
        field3: undefined,
        field4: "",
        field5: undefined,
      });
    });
  });
});

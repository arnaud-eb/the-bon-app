import { zxcvbn } from "@zxcvbn-ts/core";
import { pwnedPassword } from "hibp";

interface PasswordValidationResult {
  isValid: boolean;
  errors: string[];
  score?: number;
  suggestions?: string[];
}

/**
 * Validate password strength using zxcvbn
 * Requires score >= 3 (Strong) for acceptance
 */
function validatePasswordStrength(password: string): {
  isValid: boolean;
  score: number;
  suggestions: string[];
} {
  const result = zxcvbn(password);

  return {
    isValid: result.score >= 3,
    score: result.score,
    suggestions: result.feedback.suggestions || [],
  };
}

/**
 * Check if password has been compromised in data breaches
 * Uses Have I Been Pwned API with k-anonymity
 */
async function validatePasswordNotPwned(password: string): Promise<{
  isValid: boolean;
  error?: string;
}> {
  try {
    const breachCount = await pwnedPassword(password);
    return {
      isValid: breachCount === 0,
    };
  } catch (error) {
    // If API fails, allow password (graceful fallback)
    console.warn("Password breach check failed:", error);
    return {
      isValid: true,
      error: "Unable to check against breach database",
    };
  }
}

/**
 * Comprehensive password validation
 * Combines length, strength, and breach checks
 */
export async function validatePassword(
  password: string
): Promise<PasswordValidationResult> {
  const errors: string[] = [];

  // Basic length validation
  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long.");
  }

  if (password.length > 128) {
    errors.push("Password must be less than 128 characters.");
  }

  // Advanced validation only if basic requirements are met
  if (password.length >= 8 && password.length <= 128) {
    // Strength validation with zxcvbn
    const strengthResult = validatePasswordStrength(password);
    if (!strengthResult.isValid) {
      const message =
        strengthResult.suggestions.length > 0
          ? strengthResult.suggestions.join(" ")
          : `Password strength: ${strengthResult.score}/4. Please create a stronger password.`;
      errors.push(message);
    }

    // Breach validation (already handles errors gracefully)
    const breachResult = await validatePasswordNotPwned(password);
    if (!breachResult.isValid) {
      errors.push(
        "This password has been found in data breaches. Please choose a different password."
      );
    }

    return {
      isValid: errors.length === 0,
      errors,
      score: strengthResult.score,
      suggestions: strengthResult.suggestions,
    };
  }

  return {
    isValid: false,
    errors,
  };
}

/**
 * Utility functions for handling Zod validation errors
 */

/**
 * Extracts the first error message from a Zod validation error field
 * Handles both single string errors and string array errors
 *
 * @param error - The error value from Zod's flatten().fieldErrors
 * @returns The first error message as a string, or undefined if no error
 */
export function getErrorMessage(
  error: string | string[] | undefined
): string | undefined;

/**
 * Extracts error messages for multiple fields at once
 *
 * @param errors - The errors object from Zod's flatten().fieldErrors
 * @param fields - Array of field names to extract errors for
 * @returns Object with field names as keys and first error message as values
 */
export function getErrorMessage<T extends string>(
  errors: Record<string, string | string[] | undefined>,
  fields: readonly T[]
): Record<T, string | undefined>;

export function getErrorMessage(
  errorOrErrors:
    | string
    | string[]
    | undefined
    | Record<string, string | string[] | undefined>,
  fields?: readonly string[]
): string | undefined | Record<string, string | undefined> {
  // Single field case
  if (fields === undefined) {
    const error = errorOrErrors as string | string[] | undefined;
    if (Array.isArray(error)) {
      return error.length > 0 ? error[0] : undefined;
    }
    return typeof error === "string" ? error : undefined;
  }

  // Multiple fields case
  const errors = errorOrErrors as Record<string, string | string[] | undefined>;
  const result = {} as Record<string, string | undefined>;

  for (const field of fields) {
    result[field] = getErrorMessage(errors[field]);
  }

  return result;
}

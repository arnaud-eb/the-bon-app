import "server-only";

/**
 * Central registry for all email templates
 * Import and re-export all templates from this file
 */

export { getWelcomeEmailTemplate } from "./welcome";
export { getSubmissionEmailTemplate } from "./submission";
export { getRejectionEmailTemplate } from "./rejection";
export { getAdminSubmissionEmailTemplate } from "./admin-submission";
export { getEventConfirmationEmailTemplate } from "./event-confirmation";
export { getPasswordResetEmailTemplate } from "./password-reset";

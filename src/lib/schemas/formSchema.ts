import { z } from "zod";

export const location = z.enum(["Luxembourg", "France", "Germany", "Belgium"], {
  required_error: "Please select a location",
});

export const educationDegree = z.enum(
  ["Baccalaureat / A-levels", "Bachelors Degree", "Masters Degree", "PhD"],
  {
    required_error: "Please select an education degree",
  }
);

export const jobStatus = z.enum(
  [
    "Looking for a job",
    "Unemployed not looking for a job",
    "Full time job",
    "Part time job",
    "Student",
  ],
  {
    required_error: "Please select a job status",
  }
);

export const areasOfInterest = z.enum([
  "Sports",
  "Party",
  "Fashion",
  "Arts",
  "Concerts",
  "Interior Design",
]);

export const lookingFor = z.enum([
  "Build friendships",
  "Networking",
  "Social events and activities",
  "Support and mentorship",
]);

export const idealSocialExperience = z.enum(
  [
    "Casual hangouts with a small group",
    "Large parties and events",
    "Outdoor/active activities (e.g., hiking, sports)",
    "Creative or artistic gatherings (e.g., workshops, exhibitions)",
    "Quiet, intimate settings (e.g., book clubs, dinners)",
  ],
  {
    errorMap: () => ({ message: "Please select an option" }),
  }
);

export const preferredLanguages = z.enum([
  "English",
  "French",
  "German",
  "Luxembourgish",
]);

export const preferredDays = z.enum([
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]);

export type Location = z.infer<typeof location>;
export type EducationDegree = z.infer<typeof educationDegree>;
export type JobStatus = z.infer<typeof jobStatus>;
export type AreaOfInterest = z.infer<typeof areasOfInterest>;
export type LookingFor = z.infer<typeof lookingFor>;
export type IdealSocialExperience = z.infer<typeof idealSocialExperience>;
export type PreferredLanguage = z.infer<typeof preferredLanguages>;
export type PreferredDay = z.infer<typeof preferredDays>;

export type CheckboxWithOtherField =
  | "areasOfInterest"
  | "lookingFor"
  | "preferredLanguages";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  familyName: z.string().min(1, "Family name is required"),
  dateOfBirth: z.string().date("Please enter a valid date"),
  email: z.string().email("Invalid email address"),
  location,
  educationDegree,
  jobStatus,
  industry: z.string().min(1, "Please specify your industry"),
  areasOfInterest: z
    .array(z.string())
    .min(1, "Please select at least one area of interest")
    .refine(
      (items) =>
        items.every(
          (item) =>
            areasOfInterest.safeParse(item).success || item.trim().length > 0
        ),
      "Please specify your other area of interest"
    ),
  lookingFor: z
    .array(z.string())
    .min(1, "Please select at least one option")
    .refine(
      (items) =>
        items.every(
          (item) => lookingFor.safeParse(item).success || item.trim().length > 0
        ),
      "Please specify what you are looking for"
    ),
  idealSocialExperience,
  preferredLanguages: z
    .array(z.string())
    .min(1, "Please select at least one language")
    .refine(
      (items) =>
        items.every(
          (item) =>
            preferredLanguages.safeParse(item).success || item.trim().length > 0
        ),
      "Please specify your other preferred language"
    ),
  hobbiesOrSkills: z.string(),
  hearAboutUs: z.string().min(1, "Please specify how you heard about us"),
  preferredDays: z
    .array(preferredDays)
    .min(1, "Please select at least one preferred day"),
  privacyPolicyConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the Privacy Policy to continue",
  }),
  marketingConsent: z.boolean().optional(),
});

export default formSchema;

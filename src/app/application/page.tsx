"use client";

import { useState, useEffect } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";
import { Checkbox } from "@/components/ui/Checkbox";
import type React from "react";
import emailjs from "@emailjs/browser";
import { CheckCircle, XCircle } from "lucide-react";
import ProgressBar from "@/components/application/ProgressBar";
import FormInput from "@/components/application/FormInput";
import { useRouter } from "next/navigation";

// Define Zod schema for form validation
const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  familyName: z.string().min(1, "Family name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  email: z.string().email("Invalid email address"),
  location: z.enum(["Luxembourg", "France", "Germany", "Belgium"], {
    required_error: "Please select a location",
  }),
  educationDegree: z.enum(
    ["Baccalaureat / A-levels", "Bachelors Degree", "Masters Degree", "PhD"],
    {
      required_error: "Please select an education degree",
    }
  ),
  jobStatus: z.enum(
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
  ),
  industry: z.string().optional(),
  areasOfInterest: z
    .array(z.string())
    .min(1, "Please select at least one area of interest"),
  lookingFor: z.array(z.string()).min(1, "Please select at least one option"),
  idealSocialExperience: z.string().min(1, "Please select an option"),
  preferredLanguages: z
    .array(z.string())
    .min(1, "Please select at least one language"),
  hobbiesOrSkills: z.object({
    hasHobbies: z.boolean(),
    details: z.string().optional(),
  }),
  hearAboutUs: z.object({
    source: z.string(),
    details: z.string().optional(),
  }),
  preferredDays: z
    .array(z.string())
    .min(1, "Please select at least one preferred day"),
});

export type FormData = z.infer<typeof formSchema>;
export type HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => void;

export default function ApplicationForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    familyName: "",
    dateOfBirth: "",
    email: "",
    location: "Luxembourg",
    educationDegree: "Baccalaureat / A-levels",
    jobStatus: "Looking for a job",
    industry: "",
    areasOfInterest: [],
    lookingFor: [],
    idealSocialExperience: "Casual hangouts with a small group",
    preferredLanguages: [],
    hobbiesOrSkills: { hasHobbies: true, details: "" },
    hearAboutUs: { source: "", details: "" },
    preferredDays: [],
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [countdown, setCountdown] = useState(5);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleRadioChange = (name: keyof FormData, value: string) => {
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleCheckboxChange = (
    name: keyof FormData,
    value: string,
    checked: boolean
  ) => {
    setFormData((prevState) => {
      const currentArray = prevState[name] as string[];
      if (checked) {
        return { ...prevState, [name]: [...currentArray, value] };
      } else {
        return {
          ...prevState,
          [name]: currentArray.filter((item) => item !== value),
        };
      }
    });
  };

  const handleHobbiesChange = (value: "Yes" | "No") => {
    console.log("value", value);
    const hasHobbies = value === "Yes";
    setFormData((prev) => ({
      ...prev,
      hobbiesOrSkills: {
        hasHobbies,
        details: hasHobbies ? prev.hobbiesOrSkills.details : "",
      },
    }));
  };

  const handleHobbiesDetailsChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prevState) => ({
      ...prevState,
      hobbiesOrSkills: {
        ...prevState.hobbiesOrSkills,
        details: e.target.value,
      },
    }));
  };

  const handleHearAboutUsChange = (value: string) => {
    setFormData((prevState) => ({
      ...prevState,
      hearAboutUs: { ...prevState.hearAboutUs, source: value },
    }));
  };

  const validateStep = (currentStep: number): boolean => {
    let stepSchema: z.ZodType<unknown>;

    switch (currentStep) {
      case 1:
        stepSchema = formSchema.pick({
          firstName: true,
          familyName: true,
          dateOfBirth: true,
          email: true,
        });
        break;
      case 2:
        stepSchema = formSchema.pick({ location: true });
        break;
      case 3:
        stepSchema = formSchema.pick({ educationDegree: true });
        break;
      case 4:
        stepSchema = formSchema.pick({ jobStatus: true, industry: true });
        break;
      case 5:
        stepSchema = formSchema.pick({ areasOfInterest: true });
        break;
      case 6:
        stepSchema = formSchema.pick({ lookingFor: true });
        break;
      case 7:
        stepSchema = formSchema.pick({ idealSocialExperience: true });
        break;
      case 8:
        stepSchema = formSchema.pick({ preferredLanguages: true });
        break;
      case 9:
        stepSchema = formSchema.pick({ hobbiesOrSkills: true });
        break;
      case 10:
        stepSchema = formSchema.pick({ hearAboutUs: true });
        break;
      case 11:
        stepSchema = formSchema.pick({ preferredDays: true });
        break;
      default:
        return false;
    }

    try {
      stepSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(error.flatten().fieldErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const currentStepValid = validateStep(step);
    if (currentStepValid) {
      if (step < 11) {
        setStep(step + 1);
      } else {
        console.log(formData);
        // Send email
        try {
          const result = await emailjs.send(
            "service_mwkrfz6", // Replace with your EmailJS service ID
            "template_29fxsid", // Replace with your EmailJS template ID
            {
              // to_email: "recipient@example.com", // Replace with the recipient's email
              to_name: "Melo",
              from_name: `${formData.firstName} ${formData.familyName}`,
              message: JSON.stringify(formData, null, 2), // Format the form data as a readable string
            },
            "rw0feRiodD3TLuOaC" // Replace with your EmailJS public key
          );
          console.log(result.text);
          // Add a small delay before updating the status
          setTimeout(() => setSubmissionStatus("success"), 100);
        } catch (error) {
          console.error("Failed to send email:", error);
          // Add a small delay before updating the status
          setTimeout(() => setSubmissionStatus("error"), 100);
        }
      }
    }
  };

  useEffect(() => {
    emailjs.init("rw0feRiodD3TLuOaC"); // Replace with your actual public key
  }, []);

  useEffect(() => {
    if (submissionStatus === "success") {
      const timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);

      const redirect = setTimeout(() => {
        router.push("/");
      }, 5000);

      return () => {
        clearInterval(timer);
        clearTimeout(redirect);
      };
    }
  }, [submissionStatus, router]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <FormInput
              type="text"
              name="firstName"
              label="What is your first name?"
              value={formData.firstName}
              handleChange={handleChange}
              placeholder="Enter your first name"
              error={errors.firstName}
            />
            <FormInput
              type="text"
              name="familyName"
              label="What is your family name?"
              value={formData.familyName}
              handleChange={handleChange}
              placeholder="Enter your family name"
              error={errors.familyName}
            />
            <FormInput
              type="date"
              name="dateOfBirth"
              label="What is your date of birth?"
              value={formData.dateOfBirth}
              handleChange={handleChange}
              error={errors.dateOfBirth}
              //TODO: style the calendar-picker-indicator
            />
            <FormInput
              type="email"
              name="email"
              label="What is your email?"
              value={formData.email}
              handleChange={handleChange}
              placeholder="Enter your email address"
              error={errors.email}
            />
          </>
        );
      case 2:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              Where do you currently live?
            </Label>
            <RadioGroup
              value={formData.location}
              onValueChange={(value) => handleRadioChange("location", value)}
              className="mt-2 space-y-2"
            >
              {["Luxembourg", "France", "Germany", "Belgium"].map((country) => (
                <div key={country} className="flex items-center">
                  <RadioGroupItem
                    value={country}
                    id={country}
                    className="text-bluepurple focus:ring-bluepurple"
                  />
                  <Label
                    htmlFor={country}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {country}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {errors.location && (
              <p className="text-red-500 text-sm mt-1">{errors.location}</p>
            )}
          </div>
        );
      case 3:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              What is your education degree?
            </Label>
            <RadioGroup
              value={formData.educationDegree}
              onValueChange={(value) =>
                handleRadioChange("educationDegree", value)
              }
              className="mt-2 space-y-2"
            >
              {[
                "Baccalaureat / A-levels",
                "Bachelors Degree",
                "Masters Degree",
                "PhD",
              ].map((degree) => (
                <div key={degree} className="flex items-center">
                  <RadioGroupItem
                    value={degree}
                    id={degree}
                    className="text-bluepurple focus:ring-bluepurple"
                  />
                  <Label
                    htmlFor={degree}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {degree}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {errors.educationDegree && (
              <p className="text-red-500 text-sm mt-1">
                {errors.educationDegree}
              </p>
            )}
          </div>
        );
      case 4:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              What is your current job status?
            </Label>
            <RadioGroup
              value={formData.jobStatus}
              onValueChange={(value) => handleRadioChange("jobStatus", value)}
              className="mt-2 space-y-2"
            >
              {[
                "Looking for a job",
                "Unemployed not looking for a job",
                "Full time job",
                "Part time job",
                "Student",
              ].map((status) => (
                <div key={status} className="flex items-center">
                  <RadioGroupItem
                    value={status}
                    id={status}
                    className="text-bluepurple focus:ring-bluepurple"
                  />
                  <Label
                    htmlFor={status}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {status}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {errors.jobStatus && (
              <p className="text-red-500 text-sm mt-1">{errors.jobStatus}</p>
            )}
            {(formData.jobStatus === "Full time job" ||
              formData.jobStatus === "Part time job") && (
              <FormInput
                type="text"
                name="industry"
                label="What industry do you work in?"
                value={formData.industry}
                handleChange={handleChange}
                placeholder="Enter your industry"
                error={errors.industry}
                className="mt-4"
              />
            )}
          </div>
        );
      case 5:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              What are your areas of interest?
            </Label>
            <div className="mt-2 space-y-2">
              {[
                "Sports",
                "Party",
                "Fashion",
                "Arts",
                "Concerts",
                "Interior Design",
              ].map((interest) => (
                <div key={interest} className="flex items-center space-x-2">
                  <Checkbox
                    id={interest}
                    checked={formData.areasOfInterest.includes(interest)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "areasOfInterest",
                        interest,
                        checked as boolean
                      )
                    }
                    className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                  />
                  <Label
                    htmlFor={interest}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {interest}
                  </Label>
                </div>
              ))}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="other-interest"
                  checked={formData.areasOfInterest.includes("Other")}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange(
                      "areasOfInterest",
                      "Other",
                      checked as boolean
                    )
                  }
                  className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                />
                <Label
                  htmlFor="other-interest"
                  className="ml-2 font-flex font-light text-bluepurple/90"
                >
                  Other
                </Label>
              </div>
              {formData.areasOfInterest.includes("Other") && (
                <Input
                  type="text"
                  placeholder="Please specify"
                  value={
                    formData.areasOfInterest.find(
                      (i) =>
                        i !== "Other" &&
                        ![
                          "Sports",
                          "Party",
                          "Fashion",
                          "Arts",
                          "Concerts",
                          "Interior Design",
                        ].includes(i)
                    ) || ""
                  }
                  onChange={(e) => {
                    const otherInterest = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      areasOfInterest: [
                        ...prev.areasOfInterest.filter(
                          (i) =>
                            i === "Other" ||
                            [
                              "Sports",
                              "Party",
                              "Fashion",
                              "Arts",
                              "Concerts",
                              "Interior Design",
                            ].includes(i)
                        ),
                        otherInterest,
                      ],
                    }));
                  }}
                  className="mt-2 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
                />
              )}
            </div>
            {errors.areasOfInterest && (
              <p className="text-red-500 text-sm mt-1">
                {errors.areasOfInterest}
              </p>
            )}
          </div>
        );
      case 6:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              What are you looking for in The Bond?
            </Label>
            <div className="mt-2 space-y-2">
              {[
                "Build friendships",
                "Networking",
                "Social events and activities",
                "Support and mentorship",
              ].map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={option}
                    checked={formData.lookingFor.includes(option)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "lookingFor",
                        option,
                        checked as boolean
                      )
                    }
                    className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                  />
                  <Label
                    htmlFor={option}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {option}
                  </Label>
                </div>
              ))}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="other-looking-for"
                  checked={formData.lookingFor.includes("Other")}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange(
                      "lookingFor",
                      "Other",
                      checked as boolean
                    )
                  }
                  className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                />
                <Label
                  htmlFor="other-looking-for"
                  className="ml-2 font-flex font-light text-bluepurple/90"
                >
                  Other
                </Label>
              </div>
              {formData.lookingFor.includes("Other") && (
                <Input
                  type="text"
                  placeholder="Please specify"
                  value={
                    formData.lookingFor.find(
                      (i) =>
                        i !== "Other" &&
                        ![
                          "Build friendships",
                          "Networking",
                          "Social events and activities",
                          "Support and mentorship",
                        ].includes(i)
                    ) || ""
                  }
                  onChange={(e) => {
                    const otherLookingFor = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      lookingFor: [
                        ...prev.lookingFor.filter(
                          (i) =>
                            i === "Other" ||
                            [
                              "Build friendships",
                              "Networking",
                              "Social events and activities",
                              "Support and mentorship",
                            ].includes(i)
                        ),
                        otherLookingFor,
                      ],
                    }));
                  }}
                  className="mt-2 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
                />
              )}
            </div>
            {errors.lookingFor && (
              <p className="text-red-500 text-sm mt-1">{errors.lookingFor}</p>
            )}
          </div>
        );
      case 7:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              How would you describe your ideal social experience?
            </Label>
            <RadioGroup
              value={formData.idealSocialExperience}
              onValueChange={(value) =>
                handleRadioChange("idealSocialExperience", value)
              }
              className="mt-2 space-y-2"
            >
              {[
                "Casual hangouts with a small group",
                "Large parties and events",
                "Outdoor/active activities (e.g., hiking, sports)",
                "Creative or artistic gatherings (e.g., workshops, exhibitions)",
                "Quiet, intimate settings (e.g., book clubs, dinners)",
              ].map((experience) => (
                <div key={experience} className="flex items-center">
                  <RadioGroupItem
                    value={experience}
                    id={experience}
                    className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                  />
                  <Label
                    htmlFor={experience}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {experience}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            {errors.idealSocialExperience && (
              <p className="text-red-500 text-sm mt-1">
                {errors.idealSocialExperience}
              </p>
            )}
          </div>
        );
      case 8:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              What are your preferred languages for communication?
            </Label>
            <div className="mt-2 space-y-2">
              {["English", "French", "German", "Luxembourgish"].map(
                (language) => (
                  <div key={language} className="flex items-center space-x-2">
                    <Checkbox
                      id={language}
                      checked={formData.preferredLanguages.includes(language)}
                      onCheckedChange={(checked) =>
                        handleCheckboxChange(
                          "preferredLanguages",
                          language,
                          checked as boolean
                        )
                      }
                      className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                    />
                    <Label
                      htmlFor={language}
                      className="ml-2 font-flex font-light text-bluepurple/90"
                    >
                      {language}
                    </Label>
                  </div>
                )
              )}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="other-language"
                  checked={formData.preferredLanguages.includes("Other")}
                  onCheckedChange={(checked) =>
                    handleCheckboxChange(
                      "preferredLanguages",
                      "Other",
                      checked as boolean
                    )
                  }
                  className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                />
                <Label
                  htmlFor="other-language"
                  className="ml-2 font-flex font-light text-bluepurple/90"
                >
                  Other
                </Label>
              </div>
              {formData.preferredLanguages.includes("Other") && (
                <Input
                  type="text"
                  placeholder="Please specify"
                  value={
                    formData.preferredLanguages.find(
                      (l) =>
                        l !== "Other" &&
                        ![
                          "English",
                          "French",
                          "German",
                          "Luxembourgish",
                        ].includes(l)
                    ) || ""
                  }
                  onChange={(e) => {
                    const otherLanguage = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      preferredLanguages: [
                        ...prev.preferredLanguages.filter(
                          (l) =>
                            l === "Other" ||
                            [
                              "English",
                              "French",
                              "German",
                              "Luxembourgish",
                            ].includes(l)
                        ),
                        otherLanguage,
                      ],
                    }));
                  }}
                  className="mt-2 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
                />
              )}
            </div>
            {errors.preferredLanguages && (
              <p className="text-red-500 text-sm mt-1">
                {errors.preferredLanguages}
              </p>
            )}
          </div>
        );
      case 9:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              Do you have any hobbies or skills you&apos;d like to share or
              teach others in the community?
            </Label>
            <RadioGroup
              value={formData.hobbiesOrSkills.hasHobbies ? "Yes" : "No"}
              onValueChange={handleHobbiesChange}
              className="mt-2 space-y-2"
            >
              <div className="flex items-center">
                <RadioGroupItem
                  value="Yes"
                  id="has-hobbies-yes"
                  className="text-bluepurple focus:ring-bluepurple"
                />
                <Label
                  htmlFor="has-hobbies-yes"
                  className="ml-2 font-flex font-light text-bluepurple/90"
                >
                  Yes
                </Label>
              </div>
              <div className="flex items-center">
                <RadioGroupItem
                  value="No"
                  id="has-hobbies-no"
                  className="text-bluepurple focus:ring-bluepurple"
                />
                <Label
                  htmlFor="has-hobbies-no"
                  className="ml-2 font-flex font-light text-bluepurple/90"
                >
                  No
                </Label>
              </div>
            </RadioGroup>
            {formData.hobbiesOrSkills.hasHobbies && (
              <Input
                type="text"
                placeholder="Please specify your hobbies or skills"
                value={formData.hobbiesOrSkills.details}
                onChange={handleHobbiesDetailsChange}
                className="mt-2 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
              />
            )}
            {errors.hobbiesOrSkills && (
              <p className="text-red-500 text-sm mt-1">
                {errors.hobbiesOrSkills.hasHobbies}
              </p>
            )}
          </div>
        );
      case 10:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              How did you hear about The Bond?
            </Label>
            <RadioGroup
              onValueChange={handleHearAboutUsChange}
              className="mt-2 space-y-2"
            >
              {["Instagram", "Facebook", "Google", "Word of mouth"].map(
                (source) => (
                  <div key={source} className="flex items-center">
                    <RadioGroupItem
                      value={source}
                      id={source}
                      className="text-bluepurple focus:ring-bluepurple"
                    />
                    <Label
                      htmlFor={source}
                      className="ml-2 font-flex font-light text-bluepurple/90"
                    >
                      {source}
                    </Label>
                  </div>
                )
              )}
              <div className="flex items-center">
                <RadioGroupItem
                  value="Other"
                  id="other-source"
                  className="text-bluepurple focus:ring-bluepurple"
                />
                <Label
                  htmlFor="other-source"
                  className="ml-2 font-flex font-light text-bluepurple/90"
                >
                  Other
                </Label>
              </div>
            </RadioGroup>
            {formData.hearAboutUs.source === "Other" && (
              <Input
                type="text"
                placeholder="Please include details"
                value={formData.hearAboutUs.details}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    hearAboutUs: {
                      ...prev.hearAboutUs,
                      details: e.target.value,
                    },
                  }))
                }
                className="mt-2 bg-white border-pinkmimi focus:ring-cerise-500 font-light text-bluepurple placeholder-bluepurple/90"
              />
            )}
            {errors.hearAboutUs && (
              <p className="text-red-500 text-sm mt-1">
                {errors.hearAboutUs.source}
              </p>
            )}
          </div>
        );
      case 11:
        return (
          <div>
            <Label className="font-display italic text-bluepurple text-xl">
              Do you have preferred days to attend The Bond events?
            </Label>
            <div className="mt-2 space-y-2">
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day) => (
                <div key={day} className="flex items-center space-x-2">
                  <Checkbox
                    id={day}
                    checked={formData.preferredDays.includes(day)}
                    onCheckedChange={(checked) =>
                      handleCheckboxChange(
                        "preferredDays",
                        day,
                        checked as boolean
                      )
                    }
                    className="text-cerise-500 focus:ring-cerise-500 border-bluepurple"
                  />
                  <Label
                    htmlFor={day}
                    className="ml-2 font-flex font-light text-bluepurple/90"
                  >
                    {day}
                  </Label>
                </div>
              ))}
            </div>
            {errors.preferredDays && (
              <p className="text-red-500 text-sm mt-1">
                {errors.preferredDays}
              </p>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <ProgressBar step={step} />
        <div className="space-y-8 p-8 bg-apricot rounded-3xl shadow-lg">
          {submissionStatus === "idle" ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {renderStep()}
              <div className="flex flex-col xs:flex-row gap-2 xs:gap-0 justify-between pt-6">
                {step > 1 && (
                  <Button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex px-8 py-3 rounded-lg transition-colors duration-200 cursor-pointer"
                  >
                    Previous
                  </Button>
                )}
                <Button
                  type="submit"
                  className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex px-8 py-3 rounded-lg transition-colors duration-200 ml-auto cursor-pointer w-full xs:w-fit"
                >
                  {step === 11 ? "Submit Application" : "Next"}
                </Button>
              </div>
            </form>
          ) : submissionStatus === "success" ? (
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <CheckCircle className="w-16 h-16 text-green-600" />
              <h2 className="text-2xl font-bold text-bluepurple">
                Application Submitted Successfully!
              </h2>
              <p className="text-bluepurple/90">
                Thank you for your interest in The Bond. We&apos;ll be in touch
                soon.
              </p>
              <p className="text-bluepurple/90">
                Redirecting to home page in {countdown} seconds...
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <XCircle className="w-16 h-16 text-red-600" />
              <h2 className="text-2xl font-bold text-bluepurple">
                Submission Failed
              </h2>
              <p className="text-bluepurple/90">
                We&apos;re sorry, but there was an error submitting your
                application. Please try again later.
              </p>
              <Button
                onClick={() => setSubmissionStatus("idle")}
                className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex px-8 py-3 rounded-lg transition-colors duration-200 cursor-pointer"
              >
                Try Again
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

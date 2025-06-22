"use client";

import type React from "react";
import { useState } from "react";
import { z } from "zod";
import ProgressBar from "@/components/apply/ProgressBar";
import FormNavigation from "@/components/apply/FormNavigation";
import SubmissionStatus from "@/components/apply/SubmissionStatus";
import {
  PersonalInfoStep,
  LocationStep,
  EducationStep,
  JobStatusStep,
  HobbiesStep,
  AreasOfInterestStep,
  LookingForStep,
  IdealSocialExperienceStep,
  PreferredLanguagesStep,
  PreferredDaysStep,
  HearAboutUsStep,
} from "@/components/apply/steps";
import { submitApplicationAction } from "@/components/apply/actions";
import formSchema, {
  AreaOfInterest,
  LookingFor,
  PreferredLanguage,
  PreferredDay,
} from "@/lib/schemas/formSchema";
import { getErrorMessage } from "@/lib/schemas/validationUtils";
import ConsentStep from "./steps/ConsentStep";

export type FormData = z.infer<typeof formSchema>;

export type HandleChange = (e: React.ChangeEvent<HTMLInputElement>) => void;

export type RadioChangeHandler = (
  name:
    | "location"
    | "educationDegree"
    | "jobStatus"
    | "idealSocialExperience"
    | "hearAboutUs",
  value: FormData[typeof name]
) => void;

export type JobStatusChangeHandler = (value: FormData["jobStatus"]) => void;

export type CheckboxChangeParams<T extends string> = {
  name: T;
  value: T extends "areasOfInterest"
    ? AreaOfInterest
    : T extends "lookingFor"
    ? LookingFor
    : T extends "preferredLanguages"
    ? PreferredLanguage
    : T extends "preferredDays"
    ? PreferredDay
    : never;
  checked: boolean;
};

export type HandleCheckboxChange = <
  T extends
    | "areasOfInterest"
    | "lookingFor"
    | "preferredLanguages"
    | "preferredDays"
>(
  params: CheckboxChangeParams<T>
) => void;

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
    hobbiesOrSkills: "",
    hearAboutUs: "Instagram",
    preferredDays: [],
    privacyPolicyConsent: false,
    marketingConsent: false,
  });
  const [errors, setErrors] = useState<
    Record<string, string | string[] | undefined>
  >({});
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange: HandleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleRadioChange: RadioChangeHandler = (name, value) => {
    setErrors({});
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleJobStatusChange: JobStatusChangeHandler = (value) => {
    handleRadioChange("jobStatus", value);
    if (value !== "Full time job" && value !== "Part time job") {
      setFormData((prevState) => ({ ...prevState, industry: "" }));
    }
  };

  const handleCheckboxChange: HandleCheckboxChange = ({
    name,
    value,
    checked,
  }) => {
    setErrors({});
    setFormData((prevState) => {
      const currentArray = prevState[name];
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

  const handleOtherChange = (
    field: "areasOfInterest" | "lookingFor" | "preferredLanguages",
    predefinedOptions: string[],
    checked: boolean,
    value?: string
  ) => {
    setErrors({});
    setFormData((prev) => {
      if (checked) {
        return {
          ...prev,
          [field]: [
            ...prev[field].filter((i) => predefinedOptions.includes(i)),
            value || "",
          ],
        };
      } else {
        return {
          ...prev,
          [field]: prev[field].filter((i) => predefinedOptions.includes(i)),
        };
      }
    });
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
        if (
          formData.jobStatus === "Full time job" ||
          formData.jobStatus === "Part time job"
        ) {
          stepSchema = formSchema.pick({ jobStatus: true, industry: true });
        } else {
          stepSchema = formSchema.pick({ jobStatus: true });
        }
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
      case 12:
        stepSchema = formSchema.pick({
          privacyPolicyConsent: true,
          marketingConsent: true,
        });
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
      if (step < 12) {
        setStep(step + 1);
      } else {
        setIsSubmitting(true);
        // TODO: show loading indicator
        try {
          const result = await submitApplicationAction(formData);
          if (result.success) {
            setSubmissionStatus("success");
            window.localStorage.setItem("emailForSignIn", formData.email);
          } else {
            setSubmissionStatus("error");
          }
        } catch (error) {
          console.error("Failed to submit application:", error);
          setSubmissionStatus("error");
        } finally {
          setIsSubmitting(false);
        }
      }
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleRetry = () => {
    setSubmissionStatus("idle");
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <PersonalInfoStep
            formData={formData}
            handleChange={handleChange}
            errors={errors}
          />
        );
      case 2:
        return (
          <LocationStep
            value={formData.location}
            handleRadioChange={handleRadioChange}
            error={getErrorMessage(errors.location)}
          />
        );
      case 3:
        return (
          <EducationStep
            value={formData.educationDegree}
            handleRadioChange={handleRadioChange}
            error={getErrorMessage(errors.educationDegree)}
          />
        );
      case 4:
        return (
          <JobStatusStep
            jobStatus={formData.jobStatus}
            industry={formData.industry}
            onJobStatusChange={handleJobStatusChange}
            onIndustryChange={handleChange}
            errors={{
              jobStatus: getErrorMessage(errors.jobStatus),
              industry: getErrorMessage(errors.industry),
            }}
          />
        );
      case 5:
        return (
          <AreasOfInterestStep
            selectedValues={formData.areasOfInterest}
            onCheckboxChange={handleCheckboxChange}
            onOtherChange={handleOtherChange}
            error={getErrorMessage(errors.areasOfInterest)}
          />
        );
      case 6:
        return (
          <LookingForStep
            selectedValues={formData.lookingFor}
            onCheckboxChange={handleCheckboxChange}
            onOtherChange={handleOtherChange}
            error={getErrorMessage(errors.lookingFor)}
          />
        );
      case 7:
        return (
          <IdealSocialExperienceStep
            value={formData.idealSocialExperience}
            handleRadioChange={handleRadioChange}
            error={getErrorMessage(errors.idealSocialExperience)}
          />
        );
      case 8:
        return (
          <PreferredLanguagesStep
            selectedValues={formData.preferredLanguages}
            onCheckboxChange={handleCheckboxChange}
            onOtherChange={handleOtherChange}
            error={getErrorMessage(errors.preferredLanguages)}
          />
        );
      case 9:
        return (
          <HobbiesStep
            value={formData.hobbiesOrSkills}
            onChange={handleChange}
            error={getErrorMessage(errors.hobbiesOrSkills)}
          />
        );
      case 10:
        return (
          <HearAboutUsStep
            value={formData.hearAboutUs}
            onChange={handleRadioChange}
            error={getErrorMessage(errors.hearAboutUs)}
          />
        );
      case 11:
        return (
          <PreferredDaysStep
            selectedValues={formData.preferredDays}
            onCheckboxChange={handleCheckboxChange}
            error={getErrorMessage(errors?.preferredDays)}
          />
        );
      case 12:
        return (
          <ConsentStep
            privacyPolicyConsent={formData.privacyPolicyConsent || false}
            marketingConsent={formData.marketingConsent || false}
            onPrivacyPolicyConsentChange={(checked) =>
              setFormData({ ...formData, privacyPolicyConsent: checked })
            }
            onMarketingConsentChange={(checked) =>
              setFormData({ ...formData, marketingConsent: checked })
            }
            errors={getErrorMessage(errors, [
              "privacyPolicyConsent",
              "marketingConsent",
            ])}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar step={step} />
      <div className="space-y-8 p-8 bg-apricot rounded-3xl shadow-lg">
        {submissionStatus === "idle" ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            {renderStep()}
            <FormNavigation
              currentStep={step}
              totalSteps={12}
              onPrevious={handlePrevious}
              isSubmitting={isSubmitting}
            />
          </form>
        ) : (
          <SubmissionStatus status={submissionStatus} onRetry={handleRetry} />
        )}
      </div>
    </div>
  );
}

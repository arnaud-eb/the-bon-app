import { RadioGroupField } from "../RadioGroupField";
import {
  JobStatus,
  jobStatus as jobStatusSchema,
} from "@/lib/schemas/formSchema";
import { HandleChange, JobStatusChangeHandler } from "../ApplicationForm";
import FormInput from "../../ui/FormInput";

interface JobStatusStepProps {
  jobStatus: JobStatus;
  industry?: string;
  onJobStatusChange: JobStatusChangeHandler;
  onIndustryChange: HandleChange;
  errors?: {
    jobStatus?: string;
    industry?: string;
  };
}

export default function JobStatusStep({
  jobStatus,
  industry,
  onJobStatusChange,
  onIndustryChange,
  errors,
}: JobStatusStepProps) {
  return (
    <div>
      <RadioGroupField
        label="What is your current job status?"
        value={jobStatus}
        options={jobStatusSchema.options}
        onChange={(value) => onJobStatusChange(value as JobStatus)}
        error={errors?.jobStatus}
        name="jobStatus"
      />
      {(jobStatus === "Full time job" || jobStatus === "Part time job") && (
        <FormInput
          type="text"
          name="industry"
          label="What industry do you work in?"
          value={industry}
          handleChange={onIndustryChange}
          placeholder="Enter your industry"
          error={errors?.industry}
          className="mt-4"
        />
      )}
    </div>
  );
}

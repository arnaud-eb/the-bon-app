import SuccessMessage from "./SuccessMessage";
import ErrorMessage from "./ErrorMessage";

interface SubmissionStatusProps {
  status: "idle" | "success" | "error";
  onRetry: () => void;
}

export default function SubmissionStatus({
  status,
  onRetry,
}: SubmissionStatusProps) {
  if (status === "idle") {
    return null;
  }

  if (status === "success") {
    return <SuccessMessage />;
  }

  return <ErrorMessage onRetry={onRetry} />;
}

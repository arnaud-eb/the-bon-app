import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorMessageProps {
  onRetry: () => void;
}

export default function ErrorMessage({ onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <XCircle className="w-16 h-16 text-red-600" />
      <h2 className="text-2xl font-bold text-bluepurple">Submission Failed</h2>
      <p className="text-bluepurple/90">
        We&apos;re sorry, but there was an error submitting your application.
        Please try again later.
      </p>
      <Button
        onClick={onRetry}
        className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex px-8 py-3 rounded-lg transition-colors duration-200"
      >
        Try Again
      </Button>
    </div>
  );
}

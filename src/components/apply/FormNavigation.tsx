import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";

interface FormNavigationProps {
  currentStep: number;
  totalSteps: number;
  onPrevious: () => void;
  isSubmitting?: boolean;
}

export default function FormNavigation({
  currentStep,
  totalSteps,
  onPrevious,
  isSubmitting = false,
}: FormNavigationProps) {
  return (
    <div className="flex flex-col xs:flex-row gap-2 xs:gap-0 justify-between pt-6">
      {currentStep > 1 && (
        <Button
          type="button"
          onClick={onPrevious}
          disabled={isSubmitting}
          className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex px-8 py-3 rounded-lg transition-colors duration-200 disabled:opacity-50"
        >
          Previous
        </Button>
      )}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex px-8 py-3 rounded-lg transition-colors duration-200 ml-auto w-full xs:w-fit disabled:opacity-50 flex items-center justify-center"
      >
        {isSubmitting ? (
          <div className="flex items-center gap-2">
            <Spinner className="w-4 h-4" />
            <span>Submitting...</span>
          </div>
        ) : currentStep === totalSteps ? (
          "Submit Application"
        ) : (
          "Next"
        )}
      </Button>
    </div>
  );
}

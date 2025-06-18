import { Spinner } from "@/components/ui/Spinner";

interface LoaderProps {
  text?: string;
}

export const Loader = ({ text }: LoaderProps) => {
  return (
    <div className="text-center py-12">
      <Spinner className="mb-4 h-12 w-12 text-cerise-500 mx-auto" />
      {text && <p className="mt-4 text-lg text-violetblue">{text}</p>}
    </div>
  );
};

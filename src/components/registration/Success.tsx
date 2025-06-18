import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface SuccessProps {
  text: string;
  link: string;
}

export const Success = ({ text, link }: SuccessProps) => {
  return (
    <div className="mt-6">
      <Button
        asChild
        className="flex w-full mx-auto items-center justify-center rounded-lg bg-cerise-500 py-3 text-base font-flex text-white transition-colors duration-200 hover:bg-cerise-700"
      >
        <Link href={link}>{text}</Link>
      </Button>
    </div>
  );
};

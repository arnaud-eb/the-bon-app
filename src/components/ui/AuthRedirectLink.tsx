import Link from "next/link";
import { cn } from "@/lib/utils";

type AuthRedirectLinkProps = {
  promptText: string;
  linkText: string;
  href: string;
  containerClassName?: string;
};

export const AuthRedirectLink = ({
  promptText,
  linkText,
  href,
  containerClassName,
}: AuthRedirectLinkProps) => {
  return (
    <div className={cn("mt-6 text-center", containerClassName)}>
      <p className="text-base text-bluepurple/90 font-light">
        {promptText}{" "}
        <Link
          href={href}
          className="font-medium text-cerise-500 hover:text-cerise-700"
        >
          {linkText}
        </Link>
      </p>
    </div>
  );
};

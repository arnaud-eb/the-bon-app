import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function SuccessMessage() {
  const [countdown, setCountdown] = useState(5);
  const router = useRouter();

  useEffect(() => {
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
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <CheckCircle className="w-16 h-16 text-green-600" />
      <h2 className="text-2xl font-bold text-bluepurple">
        Application Submitted Successfully!
      </h2>
      <p className="text-bluepurple/90">
        Thank you for your interest in The Bond. We&apos;ll be in touch soon.
      </p>
      {countdown > 0 && (
        <p className="text-bluepurple/90">
          Redirecting to home page in {countdown}{" "}
          {countdown === 1 ? "second" : "seconds"}...
        </p>
      )}
    </div>
  );
}

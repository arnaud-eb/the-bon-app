import { AlertCircle, CheckCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export type MessageBannerProps = {
  text: string | null;
  type: "info" | "error" | "success";
  className?: string;
};

export type Message = Omit<MessageBannerProps, "className">;

export const MessageBanner = ({
  text,
  type,
  className,
}: MessageBannerProps) => {
  if (!text) return null;

  const typeConfig = {
    error: {
      styles: "bg-red-50 border border-red-200 text-red-700",
      Icon: <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0" />,
    },
    success: {
      styles: "bg-green-50 border border-green-200 text-green-700",
      Icon: <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0" />,
    },
    info: {
      styles: "bg-blue-50 border border-blue-200 text-blue-700",
      Icon: <Info className="h-5 w-5 mr-2 flex-shrink-0" />,
    },
  };

  const { styles, Icon } = typeConfig[type];

  return (
    <div
      className={cn(
        "px-4 py-3 rounded-lg mb-6 flex items-center",
        styles,
        className
      )}
    >
      {Icon}
      <span className="text-sm">{text}</span>
    </div>
  );
};

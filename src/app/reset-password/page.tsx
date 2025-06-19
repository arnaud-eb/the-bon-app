import SignInLinkHandler from "@/components/auth/SignInLinkHandler";
import { buildAppUrl } from "@/lib/url-utils";

export default function ResetPasswordPage() {
  return (
    <SignInLinkHandler
      mode="password-reset"
      redirectUrl={buildAppUrl("/reset-password")}
    />
  );
}

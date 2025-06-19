import SignInLinkHandler from "@/components/auth/SignInLinkHandler";
import { buildAppUrl } from "@/lib/url-utils";

export default function CompleteRegistrationPage() {
  return (
    <SignInLinkHandler
      mode="registration"
      redirectUrl={buildAppUrl("/complete-registration")}
    />
  );
}

"use client";

import { Checkbox } from "@/components/ui/Checkbox";
import { Label } from "@/components/ui/Label";
import Link from "next/link";

interface ConsentStepProps {
  privacyPolicyConsent: boolean;
  marketingConsent: boolean;
  onPrivacyPolicyConsentChange: (checked: boolean) => void;
  onMarketingConsentChange: (checked: boolean) => void;
  errors?: {
    privacyPolicyConsent?: string;
    marketingConsent?: string;
  };
}

export default function ConsentStep({
  privacyPolicyConsent,
  marketingConsent,
  onPrivacyPolicyConsentChange,
  onMarketingConsentChange,
  errors,
}: ConsentStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display italic text-bluepurple text-2xl font-bold mb-4">
          Consent & Privacy
        </h2>
        <p className="text-bluepurple/90 font-light">
          Please review and accept our privacy policy and choose your
          communication preferences.
        </p>
      </div>

      <div className="space-y-4">
        {/* Privacy Policy Consent - Required */}
        <div className="flex items-start space-x-3">
          <Checkbox
            id="privacyPolicyConsent"
            checked={privacyPolicyConsent}
            onCheckedChange={onPrivacyPolicyConsentChange}
            className="mt-1"
          />
          <div className="space-y-1">
            <Label
              htmlFor="privacyPolicyConsent"
              className="text-bluepurple font-medium cursor-pointer"
            >
              I have read and agree to the Privacy Policy
            </Label>
            <p className="text-bluepurple/70 text-sm">
              I understand how my data will be collected, used, and protected as
              outlined in the{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="text-cerise-500 hover:text-cerise-700 underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
            {errors?.privacyPolicyConsent && (
              <p className="text-red-500 text-sm">
                {errors.privacyPolicyConsent}
              </p>
            )}
          </div>
        </div>

        {/* Marketing Consent - Optional */}
        <div className="flex items-start space-x-3">
          <Checkbox
            id="marketingConsent"
            checked={marketingConsent}
            onCheckedChange={onMarketingConsentChange}
            className="mt-1"
          />
          <div className="space-y-1">
            <Label
              htmlFor="marketingConsent"
              className="text-bluepurple font-medium cursor-pointer"
            >
              I agree to receive updates about events and community news
            </Label>
            <p className="text-bluepurple/70 text-sm">
              You can unsubscribe at any time. This is optional and won&apos;t
              affect your application.
            </p>
            {errors?.marketingConsent && (
              <p className="text-red-500 text-sm">{errors.marketingConsent}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

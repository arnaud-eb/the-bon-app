"use client";

import CookieConsent from "react-cookie-consent";
import Link from "next/link";

export default function CookieConsentBanner() {
  return (
    <CookieConsent
      location="bottom"
      buttonText="Accept All"
      declineButtonText="Essential Only"
      cookieName="thebond_cookie_consent"
      enableDeclineButton={true}
      style={{
        background: "#35317e",
        color: "white",
        fontSize: "14px",
        padding: "16px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "12px",
      }}
      buttonStyle={{
        background: "#e91e63",
        color: "white",
        fontSize: "14px",
        padding: "8px 16px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        minWidth: "100px",
      }}
      declineButtonStyle={{
        background: "transparent",
        color: "white",
        fontSize: "14px",
        padding: "8px 16px",
        border: "1px solid white",
        borderRadius: "4px",
        cursor: "pointer",
        minWidth: "100px",
      }}
      expires={365}
    >
      <div style={{ flex: "1", minWidth: "300px" }}>
        <strong>We use cookies to improve your experience</strong>
        <br />
        Essential cookies are already enabled for site functionality. We&apos;d
        like to use additional cookies for analytics and performance
        optimization.{" "}
        <Link href="/privacy" className="underline hover:text-pink-200">
          Learn more
        </Link>
      </div>
    </CookieConsent>
  );
}

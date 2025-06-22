import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-bluepurple hover:text-cerise-500 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="prose prose-lg max-w-none">
          <h1 className="font-display italic text-bluepurple text-4xl font-bold mb-8">
            Privacy Policy
          </h1>

          <p className="text-bluepurple/90 font-light mb-8">
            At The Bond, we are committed to protecting your privacy and
            ensuring a safe experience. This Privacy Policy outlines how we
            collect, use, and protect your personal data in compliance with the
            General Data Protection Regulation (GDPR) and other applicable
            privacy laws in Luxembourg.
          </p>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              1. Personal Data We Collect
            </h2>
            <p className="text-bluepurple/90 font-light mb-4">
              We collect the following types of personal data when you visit our
              website or use our services:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light">
              <li>
                <strong>Identification and Contact Data:</strong> Name, email
                address, date of birth
              </li>
              <li>
                <strong>Profile and Preference Data:</strong> Information about
                your background, interests, preferences, and social needs to
                help us match you with the right community and events
              </li>
              <li>
                <strong>Technical Data:</strong> IP address, browser type,
                device information, browsing behavior, cookies
              </li>
              <li>
                <strong>Transaction Data:</strong> Purchase history, payment
                details (if applicable)
              </li>
              <li>
                <strong>Communication Data:</strong> Information you provide
                when you apply for membership, contact us, such as support
                queries or feedback
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              2. How We Use Your Personal Data
            </h2>
            <p className="text-bluepurple/90 font-light mb-4">
              We process your personal data for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light">
              <li>To provide, improve, and personalize our services</li>
              <li>To process membership applications and fulfill orders</li>
              <li>To communicate with you about updates, offers and events</li>
              <li>
                To comply with legal obligations (e.g., accounting, fraud
                prevention)
              </li>
              <li>
                To enhance website functionality through cookies and analytics
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              3. Legal Basis for Processing
            </h2>
            <p className="text-bluepurple/90 font-light mb-4">
              We process your personal data based on the following legal
              grounds:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light">
              <li>
                <strong>Consent:</strong> Where you have given explicit consent
                (e.g., subscribing to a newsletter)
              </li>
              <li>
                <strong>Contractual Necessity:</strong> To fulfill contractual
                obligations with you (e.g., processing orders)
              </li>
              <li>
                <strong>Legal Obligation:</strong> To comply with applicable
                laws
              </li>
              <li>
                <strong>Legitimate Interests:</strong> To pursue our legitimate
                interests, such as improving our website and services, provided
                that these interests do not override your rights and freedoms
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              4. Data Retention
            </h2>
            <p className="text-bluepurple/90 font-light">
              We retain your personal data for as long as necessary to fulfill
              the purposes outlined in this Privacy Policy, or as required by
              law, whichever is longer. You can request deletion of your data at
              any time by contacting us. We will process deletion requests
              within 30 days.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              5. Sharing Your Data
            </h2>
            <p className="text-bluepurple/90 font-light mb-4">
              We may share your personal data with third parties under the
              following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light">
              <li>
                <strong>Service Providers:</strong> To third-party vendors who
                provide services on our behalf, such as payment processors,
                hosting providers, or email service providers
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law or in
                response to valid requests by public authorities (e.g., to
                comply with a legal obligation or protect our rights)
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger,
                acquisition, or sale of assets, your personal data may be
                transferred
              </li>
            </ul>
            <p className="text-bluepurple/90 font-light mt-4">
              We will never sell your personal data to third parties.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              6. Your Rights
            </h2>
            <p className="text-bluepurple/90 font-light mb-4">
              Under the GDPR, you have the following rights with respect to your
              personal data:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light">
              <li>
                <strong>Access:</strong> You have the right to request access to
                the personal data we hold about you
              </li>
              <li>
                <strong>Correction:</strong> You have the right to request
                corrections to any inaccurate or incomplete data
              </li>
              <li>
                <strong>Deletion:</strong> You can request the deletion of your
                personal data in certain circumstances
              </li>
              <li>
                <strong>Restriction:</strong> You have the right to request
                restriction of processing
              </li>
              <li>
                <strong>Portability:</strong> You can request the transfer of
                your data to another service provider
              </li>
              <li>
                <strong>Objection:</strong> You can object to the processing of
                your personal data in certain situations
              </li>
            </ul>
            <p className="text-bluepurple/90 font-light mt-4">
              To exercise any of these rights, please email us at{" "}
              <a
                href="mailto:info@thebond.lu"
                className="text-bluepurple font-medium hover:text-cerise-500 transition-colors"
              >
                info@thebond.lu
              </a>{" "}
              with &apos;GDPR Request&apos; in the subject line. We will respond
              within 30 days.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              7. Cookies and Tracking Technologies
            </h2>
            <p className="text-bluepurple/90 font-light mb-4">
              Our website uses cookies and similar tracking technologies to
              improve your experience. Cookies are small text files that are
              stored on your device when you visit our website.
            </p>

            <h3 className="font-display italic text-bluepurple text-xl font-semibold mb-3">
              Essential Cookies (No Consent Required)
            </h3>
            <p className="text-bluepurple/90 font-light mb-4">
              These cookies are essential for the website to function properly
              and are automatically enabled:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light mb-4">
              <li>
                <strong>Authentication cookies:</strong> Required for user login
                and session management
              </li>
              <li>
                <strong>Cookie consent:</strong> Stores your cookie preferences
              </li>
              <li>
                <strong>Security cookies:</strong> Protect against fraud and
                ensure secure connections
              </li>
            </ul>

            <h3 className="font-display italic text-bluepurple text-xl font-semibold mb-3">
              Optional Cookies (Consent Required)
            </h3>
            <p className="text-bluepurple/90 font-light mb-4">
              These cookies help us improve your experience and require your
              consent:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-bluepurple/90 font-light">
              <li>
                <strong>Analytics cookies:</strong> Help us understand how
                visitors use our website
              </li>
              <li>
                <strong>Performance cookies:</strong> Optimize website speed and
                functionality
              </li>
              <li>
                <strong>Marketing cookies:</strong> Remember your preferences
                for future visits
              </li>
            </ul>

            <p className="text-bluepurple/90 font-light mt-4 p-4 bg-apricot rounded-lg border-l-4 border-cerise-500">
              <strong>Your Choice:</strong> You can choose to accept only
              essential cookies or all cookies. The website will function
              normally in both cases, but accepting all cookies provides a
              better experience.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              8. Security
            </h2>
            <p className="text-bluepurple/90 font-light">
              We implement reasonable technical and organizational measures to
              protect your personal data against unauthorized access,
              disclosure, alteration, or destruction. However, no method of
              transmission over the Internet or electronic storage is 100%
              secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              9. International Transfers
            </h2>
            <p className="text-bluepurple/90 font-light">
              If your personal data is transferred outside of the European
              Economic Area (EEA), we ensure that adequate safeguards are in
              place to protect your data in accordance with applicable data
              protection laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              10. Changes to This Privacy Policy
            </h2>
            <p className="text-bluepurple/90 font-light">
              We may update this Privacy Policy from time to time. Any changes
              will be posted on this page, and the effective date will be
              updated accordingly. We encourage you to review this Privacy
              Policy periodically to stay informed about how we are protecting
              your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              11. Contact Us
            </h2>
            <p className="text-bluepurple/90 font-light">
              If you have any questions or concerns about this Privacy Policy or
              how we handle your personal data, please contact us at:{" "}
              <span className="text-bluepurple font-medium mt-2">
                <a
                  href="mailto:info@thebond.lu"
                  className="hover:text-cerise-500 transition-colors"
                >
                  info@thebond.lu
                </a>
              </span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

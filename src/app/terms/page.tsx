import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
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
            Terms and Conditions of Sale
          </h1>

          <p className="text-bluepurple/90 font-light mb-8">
            These Terms and Conditions (&quot;Terms&quot;) govern the purchase
            of tickets (&quot;Tickets&quot;) for events (&quot;Events&quot;)
            through The Bond (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
            operated via the website www.thebond.lu (the &quot;Website&quot;).
            By purchasing Tickets through our Website, you agree to be bound by
            these Terms. Please read them carefully.
          </p>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              1. Introduction
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>1.1</strong> These Terms apply to all purchases of
                Tickets made through our Website.
              </p>
              <p>
                <strong>1.2</strong> By accessing or using the Website to
                purchase Tickets, you confirm that you are at least 18 years old
                and have the legal capacity to enter into a binding contract.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              2. Ticket Purchase
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>2.1 Ticket Availability:</strong> All Tickets are
                subject to availability. We reserve the right to modify or
                cancel Events and availability at any time without prior notice.
              </p>
              <p>
                <strong>2.2 Pricing:</strong> Prices for Tickets are listed on
                the Website and are inclusive of applicable taxes. Additional
                charges (e.g., service fees, booking fees) may apply and will be
                shown before checkout.
              </p>
              <p>
                <strong>2.3 Payment:</strong> Payment for Tickets must be made
                at the time of booking via the payment methods provided on the
                Website (e.g., credit card, PayPal).
              </p>
              <p>
                <strong>2.4 Confirmation:</strong> Upon successful payment, you
                will receive a confirmation email with your Ticket(s) and a
                unique reference number. This email serves as proof of purchase.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              3. Ticket Delivery
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>3.1</strong> Tickets will be delivered electronically
                via email.
              </p>
              <p>
                <strong>3.2</strong> You are responsible for ensuring the
                accuracy of the email address you provide. If you do not receive
                your Tickets within a reasonable time, please contact us
                immediately.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              4. Refunds and Cancellations
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>4.1 Refund Policy:</strong> Once a Ticket has been
                purchased, it is non-refundable except in the following
                circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>The Event is cancelled or rescheduled.</li>
                <li>
                  You are legally entitled to a refund under Luxembourg&apos;s
                  consumer protection laws.
                </li>
              </ul>
              <p>
                <strong>4.2 Event Rescheduling:</strong> If an Event is
                rescheduled, we will offer a refund or the option to transfer
                your Ticket to the new date.
              </p>
              <p>
                <strong>4.3 No Show:</strong> If you do not attend the Event, no
                refund will be issued.
              </p>
              <p>
                <strong>4.4 Cancellation by Us:</strong> If we need to cancel an
                Event for any reason, you will be entitled to a full refund,
                including any applicable service fees.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              5. Event Changes
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>5.1</strong> We reserve the right to change the date,
                time, location, or content of any Event at any time. If a major
                change occurs, we will notify you and provide options for a
                refund or ticket transfer.
              </p>
              <p>
                <strong>5.2</strong> We are not liable for any inconvenience
                caused by changes to Event details.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              6. Ticket Usage
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>6.1 Ticket Transfer:</strong> Tickets are
                non-transferable, and resale or unauthorized transfer of Tickets
                is prohibited unless explicitly stated.
              </p>
              <p>
                <strong>6.2 Lost or Stolen Tickets:</strong> We are not
                responsible for lost, stolen, or damaged Tickets. If your Ticket
                is lost or stolen, please contact us immediately.
              </p>
              <p>
                <strong>6.3 Entry Requirements:</strong> You must present your
                Ticket in the form specified (e.g., digital ticket or printed
                ticket) and may need to provide valid photo identification to
                gain entry to the Event.
              </p>
              <p>
                <strong>6.4 Age Restrictions:</strong> Certain Events may have
                age restrictions. It is your responsibility to check the age
                requirements before purchasing tickets.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              7. Event Rules and Conduct
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>7.1</strong> You agree to comply with all rules and
                regulations set by the Event organizer and venue.
              </p>
              <p>
                <strong>7.2</strong> We reserve the right to refuse entry or
                eject any attendee who fails to comply with these rules or
                engages in disruptive, dangerous, or illegal behavior.
              </p>
              <p>
                <strong>7.3</strong> We are not responsible for any loss,
                damage, injury, or theft that occurs during the Event.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              8. Liability
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>8.1</strong> Our liability is limited to the value of
                the Ticket(s) purchased, excluding any additional costs such as
                transportation or accommodation.
              </p>
              <p>
                <strong>8.2</strong> We are not liable for any indirect,
                incidental, or consequential damages arising from your purchase
                or attendance at an Event.
              </p>
              <p>
                <strong>8.3</strong> We are not responsible for any personal
                injury or loss of personal belongings during the Event.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              9. Personal Data and Privacy
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>9.1</strong> We collect and process personal data in
                accordance with our{" "}
                <Link
                  href="/privacy"
                  className="text-bluepurple font-medium hover:text-cerise-500 transition-colors"
                >
                  Privacy Policy
                </Link>
                , which can be found on the Website.
              </p>
              <p>
                <strong>9.2</strong> By purchasing Tickets, you consent to the
                collection and use of your personal data for the purposes of
                processing your order, communicating with you regarding your
                purchase, and sending you updates about future Events.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              10. Intellectual Property
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>10.1</strong> All content on the Website, including
                logos, text, graphics, images, and software, is the property of
                The Bond or our licensors and is protected by intellectual
                property laws.
              </p>
              <p>
                <strong>10.2</strong> You may not use any content from the
                Website for commercial purposes without our explicit consent.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              11. Force Majeure
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>11.1</strong> We are not liable for any failure to
                perform our obligations under these Terms if such failure is due
                to an event beyond our reasonable control, including but not
                limited to strikes, natural disasters, pandemics, or technical
                issues.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              12. Governing Law and Dispute Resolution
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>12.1</strong> These Terms are governed by the laws of
                Luxembourg.
              </p>
              <p>
                <strong>12.2</strong> Any dispute arising out of or in
                connection with these Terms will be resolved through
                negotiation, or if necessary, through the competent courts in
                Luxembourg.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              13. Changes to These Terms
            </h2>
            <div className="space-y-3 text-bluepurple/90 font-light">
              <p>
                <strong>13.1</strong> We may update these Terms from time to
                time. Any changes will be posted on the Website, and the
                effective date will be updated accordingly.
              </p>
              <p>
                <strong>13.2</strong> You are responsible for reviewing these
                Terms periodically for any updates.
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="font-display italic text-bluepurple text-2xl font-semibold mb-4">
              14. Contact Information
            </h2>
            <p className="text-bluepurple/90 font-light">
              For any questions or concerns regarding these Terms or your Ticket
              purchase, please contact us at:{" "}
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

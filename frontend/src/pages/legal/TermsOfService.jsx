import LegalLayout, { Section } from "./LegalLayout";
import brand from "../../config/brand";

export default function TermsOfService() {
  return (
    <LegalLayout
      title="Terms of Service"
      description={`The terms that govern your use of ${brand.name}.`}
    >
      <Section title="1. Agreement to terms">
        <p>
          These Terms of Service ("Terms") govern your access to and use of {brand.domain} (the
          "Service"), operated by {brand.legalEntityName}. By creating an account, booking a trip,
          or otherwise using the Service, you agree to be bound by these Terms.
        </p>
      </Section>

      <Section title="2. Eligibility">
        <p>
          You must be at least 18 years old, or the age of majority in your jurisdiction, to create
          an account or make a booking. By using the Service you represent that you meet this
          requirement.
        </p>
      </Section>

      <Section title="3. Bookings and payment">
        <ul className="list-disc pl-5 space-y-1">
          <li>All bookings are subject to availability and are confirmed only once payment is processed and you receive a confirmation reference.</li>
          <li>Prices shown are per traveler unless stated otherwise, and are subject to change until a booking is confirmed.</li>
          <li>You are responsible for providing accurate traveler information at the time of booking.</li>
          <li>Departure dates, included services, and itineraries are as described on each tour's listing page at the time of booking.</li>
        </ul>
      </Section>

      <Section title="4. Cancellations and refunds">
        <p>
          Cancellation terms vary by tour and are detailed in our{" "}
          <a href="/refund-policy" className="text-amber-700 hover:text-amber-900 font-medium">Refund Policy</a>.
          In general, cancellations made well in advance of departure are eligible for a full or
          partial refund; cancellations closer to departure may not be refundable.
        </p>
      </Section>

      <Section title="5. Travel documents and requirements">
        <p>
          You are solely responsible for ensuring you hold a valid passport, any required visas,
          and any recommended vaccinations for your destination. {brand.shortName} is not liable for
          any losses arising from your failure to meet entry requirements.
        </p>
      </Section>

      <Section title="6. Conduct on tours">
        <p>
          We reserve the right to remove any traveler from a tour, without refund, whose conduct
          endangers the safety or enjoyment of other travelers or guides.
        </p>
      </Section>

      <Section title="7. Limitation of liability">
        <p>
          To the maximum extent permitted by law, {brand.legalEntityName} is not liable for indirect,
          incidental, or consequential damages arising from your use of the Service or
          participation in a tour, including but not limited to travel delays, weather conditions,
          or third-party supplier failures.
        </p>
      </Section>

      <Section title="8. Intellectual property">
        <p>
          All content on the Service, including text, images, and the {brand.shortName} name and
          logo, is the property of {brand.legalEntityName} or its licensors and may not be used
          without permission.
        </p>
      </Section>

      <Section title="9. Account termination">
        <p>
          We may suspend or terminate your account if you violate these Terms. You may close your
          account at any time by contacting us.
        </p>
      </Section>

      <Section title="10. Governing law">
        <p>
          These Terms are governed by the laws of {brand.legalJurisdiction}, without regard to its
          conflict of law provisions.
        </p>
      </Section>

      <Section title="11. Changes to these terms">
        <p>
          We may revise these Terms from time to time. Continued use of the Service after changes
          take effect constitutes acceptance of the revised Terms.
        </p>
      </Section>

      <Section title="12. Contact us">
        <p>
          Questions about these Terms can be sent to{" "}
          <a href={`mailto:${brand.supportEmail}`} className="text-amber-700 hover:text-amber-900 font-medium">{brand.supportEmail}</a>.
        </p>
      </Section>
    </LegalLayout>
  );
}
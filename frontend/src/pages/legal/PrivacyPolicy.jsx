import LegalLayout, { Section } from "./LegalLayout";
import brand from "../../config/brand";

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description={`How ${brand.name} collects, uses, and protects your personal information.`}
    >
      <Section title="1. Overview">
        <p>
          {brand.legalEntityName} ("we," "us," or "our") operates {brand.domain} (the "Service").
          This page explains what information we collect when you use the Service, how we use it,
          and the choices you have. By using the Service, you agree to the collection and use of
          information as described here.
        </p>
      </Section>

      <Section title="2. Information we collect">
        <p>We collect a few categories of information:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Account information</strong> — name, email address, phone number, and password (stored as a salted hash, never in plain text) when you register.</li>
          <li><strong>Booking information</strong> — traveler counts, departure dates, special requests, and payment confirmation details when you reserve a trip.</li>
          <li><strong>Communications</strong> — messages you send through the contact form, and any email correspondence with our support team.</li>
          <li><strong>Usage data</strong> — pages visited, browser type, and device information, collected automatically to help us improve the Service.</li>
        </ul>
      </Section>

      <Section title="3. How we use your information">
        <ul className="list-disc pl-5 space-y-1">
          <li>To process and manage your bookings, including sending confirmation and itinerary details.</li>
          <li>To respond to support requests submitted through the contact form.</li>
          <li>To send occasional newsletter updates, only if you've opted in, with an unsubscribe link in every email.</li>
          <li>To detect and prevent fraud, abuse, or security incidents.</li>
        </ul>
      </Section>

      <Section title="4. Sharing your information">
        <p>
          We do not sell your personal information. We share data only with service providers who
          help us operate the Service (such as payment processors and email delivery providers),
          and only to the extent necessary for them to perform their function. These providers are
          contractually obligated to protect your data.
        </p>
      </Section>

      <Section title="5. Data retention">
        <p>
          We retain account and booking information for as long as your account is active, or as
          needed to comply with legal obligations, resolve disputes, and enforce our agreements.
          You may request deletion of your account at any time by contacting us.
        </p>
      </Section>

      <Section title="6. Your rights">
        <p>
          Depending on your location, you may have the right to access, correct, export, or delete
          your personal information. To exercise any of these rights, contact us at{" "}
          <a href={`mailto:${brand.supportEmail}`} className="text-amber-700 hover:text-amber-900 font-medium">{brand.supportEmail}</a>.
        </p>
      </Section>

      <Section title="7. Cookies">
        <p>
          We use a small number of essential cookies to keep you signed in and remember your
          preferences. We do not use third-party advertising or tracking cookies.
        </p>
      </Section>

      <Section title="8. Children's privacy">
        <p>
          The Service is not directed at children under 16, and we do not knowingly collect
          personal information from children.
        </p>
      </Section>

      <Section title="9. Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. Material changes will be noted on
          this page with an updated "last updated" date above.
        </p>
      </Section>

      <Section title="10. Contact us">
        <p>
          Questions about this policy can be sent to{" "}
          <a href={`mailto:${brand.supportEmail}`} className="text-amber-700 hover:text-amber-900 font-medium">{brand.supportEmail}</a>,
          or by post to our {brand.offices[0].city} office: {brand.offices[0].address}.
        </p>
      </Section>
    </LegalLayout>
  );
}
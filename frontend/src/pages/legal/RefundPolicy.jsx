import LegalLayout, { Section } from "./LegalLayout";
import brand from "../../config/brand";
import { Check, X, Clock } from "lucide-react";

function TimelineRow({ icon: Icon, window, refund, tone }) {
  const tones = {
    green:  "bg-green-50 text-green-700 border-green-100",
    amber:  "bg-amber-50 text-amber-700 border-amber-100",
    red:    "bg-red-50 text-red-700 border-red-100",
  };
  return (
    <div className={"flex items-center justify-between gap-4 rounded-xl border px-4 py-3 " + tones[tone]}>
      <div className="flex items-center gap-3">
        <Icon className="w-4 h-4 shrink-0" />
        <span className="font-medium text-sm">{window}</span>
      </div>
      <span className="text-sm font-semibold">{refund}</span>
    </div>
  );
}

export default function RefundPolicy() {
  return (
    <LegalLayout
      title="Refund Policy"
      description={`Cancellation windows and refund terms for ${brand.name} bookings.`}
    >
      <Section title="1. Standard cancellation windows">
        <p>
          Unless a specific tour listing states otherwise, the following cancellation windows apply
          to all bookings, measured from your scheduled departure date:
        </p>
        <div className="space-y-2 mt-4 not-prose">
          <TimelineRow icon={Check} window="45+ days before departure" refund="Full refund" tone="green" />
          <TimelineRow icon={Clock} window="14–44 days before departure" refund="50% refund" tone="amber" />
          <TimelineRow icon={X} window="Less than 14 days before departure" refund="No refund" tone="red" />
        </div>
      </Section>

      <Section title="2. How to request a cancellation">
        <p>
          To cancel a booking, sign in and visit{" "}
          <a href="/bookings" className="text-amber-700 hover:text-amber-900 font-medium">My Bookings</a>,
          then select "Cancel" on the relevant reservation. You'll receive a confirmation email once
          the cancellation is processed. Refunds, where applicable, are issued to the original
          payment method within 5–10 business days.
        </p>
      </Section>

      <Section title="3. Non-refundable items">
        <p>
          Certain costs are non-refundable regardless of cancellation timing, including any
          third-party permits already purchased on your behalf (such as trekking permits), and any
          payment processing fees.
        </p>
      </Section>

      <Section title="4. Trip credit option">
        <p>
          As an alternative to a cash refund, you may choose to convert your booking value into
          trip credit with no expiry, redeemable against any future {brand.shortName} departure.
          Trip credit is available even for cancellations made inside the non-refundable window.
        </p>
      </Section>

      <Section title="5. Cancellations by us">
        <p>
          In the rare case that we cancel a departure (for example due to insufficient group size
          or safety concerns), you will receive a full refund or the option to transfer to an
          alternate date at no extra cost.
        </p>
      </Section>

      <Section title="6. Force majeure">
        <p>
          For cancellations caused by events outside our reasonable control — natural disasters,
          government travel restrictions, or similar — we will work with you on a case-by-case
          basis to offer a refund, trip credit, or date change.
        </p>
      </Section>

      <Section title="7. Questions">
        <p>
          For anything not covered here, or to discuss a specific booking, reach out to{" "}
          <a href={`mailto:${brand.supportEmail}`} className="text-amber-700 hover:text-amber-900 font-medium">{brand.supportEmail}</a>{" "}
          and our team will help directly.
        </p>
      </Section>
    </LegalLayout>
  );
}
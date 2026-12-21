import React from "react";
import { Link } from "../site-router";
import { LegalLayout, Section, COMPANY } from "../components/page-layout";

const privacy = [
  ["scope", "Scope and controller"],
  ["collection", "Information we collect"],
  ["uses", "How information is used"],
  ["sharing", "Sharing and service providers"],
  ["security", "Security and storage"],
  ["retention", "Retention and deletion"],
  ["rights", "Your choices and rights"],
  ["children", "Children and third-party links"],
  ["changes", "Updates and grievances"],
].map(([id, title]) => ({ id, title }));
export function Privacy() {
  return (
    <LegalLayout
      kicker="Your data matters"
      title="Privacy Policy"
      description={`How personal, account, payment and identity information is collected and processed when you use ${COMPANY.appName} (${COMPANY.brandName}).`}
      sections={privacy}
    >
      <Section id="scope" title="1. Scope and controller">
        <p>
          This Privacy Policy applies to the <strong>{COMPANY.appName}</strong>{" "}
          mobile application (package ID: <code>{COMPANY.packageId}</code>) and
          this website, operated by <strong>{COMPANY.brandName}</strong>{" "}
          (together, the “Services”).
        </p>
        <p>
          <strong>Developer / Brand:</strong> {COMPANY.brandName}
          <br />
          <strong>App Name:</strong> {COMPANY.appName} ({COMPANY.packageId})
          <br />
          <strong>Effective Date:</strong> {COMPANY.effectiveDate}
          <br />
          <strong>Support Contact:</strong> {COMPANY.supportEmail} |{" "}
          {COMPANY.supportPhone}
        </p>
      </Section>
      <Section id="collection" title="2. Information we collect">
        <ul>
          <li>
            Registration and profile information such as full name, phone
            number, and email address.
          </li>
          <li>
            Account information, profile preferences, and authentication or
            security logs.
          </li>
          <li>
            Identity and KYC verification details (such as PAN or government
            ID details) where required for eligible precious-metal transactions
            and regulatory compliance.
          </li>
          <li>
            Transaction records, portfolio activity, payment references, and
            bank or payout information needed to process requested orders or
            withdrawals.
          </li>
          <li>
            Support messages, app diagnostics, device identifiers, and basic
            usage data to maintain app stability and security.
          </li>
        </ul>
        <p>
          Please do not share passwords, PINs, or OTPs in support messages.
        </p>
      </Section>
      <Section id="uses" title="3. How information is used">
        <p>
          {COMPANY.legalName} processes collected information to create and
          secure {COMPANY.appName} accounts, verify user identity (KYC), execute
          requested digital gold and silver transactions, display portfolio
          balances and history, process payments and physical deliveries,
          respond to customer support requests, prevent fraud, and comply with
          applicable laws.
        </p>
      </Section>
      <Section id="sharing" title="4. Sharing and service providers">
        <p>
          We do not sell your personal data. Necessary information may be shared
          only with trusted service providers strictly to deliver the Services,
          including payment gateway partners (such as Razorpay), KYC and
          banking/payout verification partners, precious-metal custody and
          fulfillment partners, cloud hosting providers, delivery partners, and
          government or regulatory authorities when lawfully required.
        </p>
      </Section>
      <Section id="security" title="5. Security and storage">
        <p>
          {COMPANY.legalName} implements industry-standard access controls,
          encrypted data transmission (HTTPS/TLS), and vendor security practices
          to protect your personal and financial data. While we strive to
          protect your information, no electronic transmission or storage method
          is 100% risk-free.
        </p>
      </Section>
      <Section id="retention" title="6. Retention and deletion">
        <p>
          Personal data is retained only for as long as necessary to provide the
          {COMPANY.appName} Services, resolve disputes, prevent fraud, and
          comply with statutory financial, tax, and KYC record-keeping
          obligations under Indian law.
        </p>
        <p>
          You may request account deletion at any time by contacting{" "}
          <a href={`mailto:${COMPANY.supportEmail}`} className="underline">
            {COMPANY.supportEmail}
          </a>
          . Certain transaction or KYC records may be retained where legally
          mandated.
        </p>
      </Section>
      <Section id="rights" title="7. Your choices and rights">
        <p>
          Depending on applicable law, you may request access to your personal
          information, correction of inaccurate data, erasure where permitted,
          grievance redressal, or withdrawal of consent. Withdrawal of consent
          does not affect lawful processing carried out prior to withdrawal.
        </p>
        <p>
          Requests can be submitted through our support channel at{" "}
          <a href={`mailto:${COMPANY.supportEmail}`} className="underline">
            {COMPANY.supportEmail}
          </a>
          , subject to identity verification to protect your account.
        </p>
      </Section>
      <Section id="children" title="8. Children and third-party links">
        <p>
          {COMPANY.appName} is intended for users who are 18 years of age or
          older and legally eligible to enter into financial transactions. We do
          not knowingly collect personal data from minors under 18.
        </p>
        <p>
          Links to third-party websites or services are governed by their
          respective privacy policies.
        </p>
      </Section>
      <Section id="changes" title="9. Updates and grievances">
        <p>
          We may update this Privacy Policy from time to time. Any material
          changes will be reflected on this page with an updated effective date.
        </p>
        <p>
          <strong>Grievance & Privacy Contact:</strong>{" "}
          {COMPANY.grievanceContact}
        </p>
        <p>
          You can also reach us via our{" "}
          <Link to="/contact-us" className="underline">
            Contact Us
          </Link>{" "}
          page.
        </p>
      </Section>
    </LegalLayout>
  );
}

import React from "react";
import { Link } from "../site-router";

export const COMPANY = {
  appName: "TiazCoins",
  packageId: "com.tiaz.digitalgold",
  brandName: "Tia'z Financial Solutions",
  legalName: "Tia'z Financial Solutions",
  registeredAddress: "Tia'z Financial Solutions, India",
  supportEmail: "Info@tiaz.com",
  supportPhone: "+91 93121 25125",
  grievanceContact:
    "Grievance Officer, Tia'z Financial Solutions (Email: Info@tiaz.com | Phone: +91 93121 25125)",
  effectiveDate: "December 21, 2026",
  appStoreUrl: "",
};
export function Hero({ kicker, title, description }) {
  return (
    <section className="page-hero">
      <div className="container-wide">
        <p className="page-kicker">{kicker}</p>
        <h1 className="page-heading">{title}</h1>
        <p className="page-lead">{description}</p>
      </div>
    </section>
  );
}
export function Section({ id, title, children }) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function LegalLayout({ kicker, title, description, sections, children }) {
  return (
    <>
      <Hero kicker={kicker} title={title} description={description} />
      <div className="container-wide legal-wrap">
        <aside className="legal-nav">
          <div className="font-bold text-forest mb-3">On this page</div>
          {sections.map((s) => (
            <a href={"#" + s.id} key={s.id}>
              {s.title}
            </a>
          ))}
          <div className="border-t border-[#dfd8c4] mt-4 pt-5 text-xs leading-6 text-[#7c806d]">
            Effective date: {COMPANY.effectiveDate}
          </div>
        </aside>
        <article className="legal-article min-w-0">
          {children}
          <p className="text-sm text-[#728176]">
            For questions, visit{" "}
            <Link to="/contact-us" className="font-bold underline">
              Contact Us
            </Link>
            .
          </p>
        </article>
      </div>
    </>
  );
}

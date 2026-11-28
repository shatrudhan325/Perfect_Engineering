import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ContactDetails } from "@/components/forms/contact-details";
import { PageIntro } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Request a Quote", href: "/request-quote" }];
export const metadata = pageMetadata("Request an Engineering Quote", "Request a quotation for industrial fabrication, structural erection, tank fabrication, piping and equipment installation.", "/request-quote");

export default function RequestQuotePage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Request a Quote." label="Quotations" description="Tell us what you need, where the work will take place and when you plan to start." crumbs={crumbs} />
      <section className="section section-soft"><div className="wrap contact-layout quote-layout">
        <div className="form-panel"><h2>Project enquiry</h2><p>All fields are required. Drawings can be shared by email after we respond.</p><EnquiryForm kind="quote" /></div>
        <ContactDetails quote />
      </div></section>
    </>
  );
}

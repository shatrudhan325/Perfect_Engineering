import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ContactDetails } from "@/components/forms/contact-details";
import { PageIntro } from "@/components/shared/primitives";
import { StructuredData } from "@/components/shared/structured-data";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

const crumbs = [{ label: "Contact", href: "/contact" }];
export const metadata = pageMetadata("Contact Perfect Engineering in Bihar", "Contact the Perfect Engineering team in Kateya, Bihar for industrial steel fabrication, structural erection and equipment installation enquiries.", "/contact");

export default function ContactPage() {
  return (
    <>
      <StructuredData data={breadcrumbSchema(crumbs)} />
      <PageIntro title="Contact our team." label="Business enquiries" description="Get in touch about industrial fabrication, erection or engineering work." crumbs={crumbs} />
      <section className="section section-soft"><div className="wrap contact-layout">
        <ContactDetails />
        <div className="form-panel"><h2>Send an enquiry</h2><EnquiryForm kind="contact" /></div>
      </div></section>
    </>
  );
}

import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { SITE_URL, pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/contact",
  name: "Contact",
  title: "Contact Adarsh Willow Bay | Site Visit & Enquiry",
  description:
    "Contact Adarsh Willow Bay for project details, pricing, floor plans, brochure requests and site visit enquiries.",
  keywords: [
    "Adarsh Willow Bay contact",
    "Adarsh Willow Bay phone number",
    "Adarsh Willow Bay site visit",
    "Adarsh Willow Bay enquiry",
  ],
};

export const metadata = pageMetadata(PAGE);

const phoneNumber = "+918317452005";
const whatsappLink =
  "https://wa.me/+918317452005?text=Hi!%20I%27m%20Interested%20In%20Adarsh%20Willow%20Bay%20Please%20Share%20Details.";

const informationSections = [
  {
    title: "Ways to Contact Our Team",
    paragraphs: [
      "The Adarsh Willow Bay sales team can be reached by phone, WhatsApp or the enquiry form on this page. Each option is designed to help you request current project information without having to visit the site first.",
      "Choose a phone call when you want to discuss your requirements directly. Use WhatsApp for a quick written enquiry, or submit the form to request a callback about pricing, floor plans, availability or a site visit.",
    ],
  },
  {
    title: "Adarsh Willow Bay Contact Number",
    paragraphs: [
      "Call +91 83174 52005 to speak with a representative about Adarsh Willow Bay. You can ask about apartment configurations, indicative prices, the latest cost sheet, available units and the process for arranging a visit.",
      "For a callback, submit your name, mobile number and email address in the form. A representative can then contact you to understand your preferred apartment type and answer your questions.",
    ],
  },
  {
    title: "Request the Brochure",
    paragraphs: [
      "The brochure can help you understand the proposed development, including apartment types, layouts and community amenities. Submit the enquiry form to request the latest available brochure and project information.",
      "Promotional material should be checked against the most recent approved plans and official project documents before any purchase decision.",
    ],
  },
  {
    title: "Booking Your Apartment",
    paragraphs: [
      "Contact the sales team to discuss your preferred configuration, budget and required documentation. The team can explain the current booking process, payment schedule and any terms that apply to the selected unit.",
      "Always request a written cost sheet and review the Agreement for Sale and other official documents before making a payment.",
    ],
  },
  {
    title: "Floor Plans and Apartment Options",
    paragraphs: [
      "Adarsh Willow Bay is described as offering 2 BHK, 3 BHK, 3.5 BHK and 4 BHK apartments. The supplied project information lists sizes from approximately 1,150 sq. ft. to 4,000 sq. ft.",
      "Submit the form to request the latest floor plan PDFs or to ask about layouts that suit your family size, preferred area and budget. Unit dimensions, carpet area and final specifications should be confirmed through official documents.",
    ],
  },
  {
    title: "Site Visits",
    paragraphs: [
      "A site visit can help you understand the project location, surrounding roads and the proposed development before booking. Contact the team to request a suitable visit time and confirm the meeting point.",
      "The project address is Bellandur Lake Road, Kariyammana Agrahara, Bellandur, Bangalore, Karnataka 560037. Traffic conditions can affect travel time, so confirm the route before leaving.",
    ],
  },
  {
    title: "Virtual Project Assistance",
    paragraphs: [
      "If an in-person visit is not possible, ask the sales team about available project photos, video walkthroughs or a virtual discussion. This can be useful for buyers who are travelling or comparing several projects.",
      "A virtual conversation is only an introductory step. Buyers should still review official plans, registration details and contractual documents before proceeding.",
    ],
  },
];

const faqs = [
  {
    question: "How can I contact the Adarsh Willow Bay sales team?",
    answer:
      "You can call +91 83174 52005, send a WhatsApp enquiry or submit the contact form on this page. A representative can help with project details, pricing, floor plans and site visits.",
  },
  {
    question: "Where is Adarsh Willow Bay located?",
    answer:
      "The project is described as being on Bellandur Lake Road, Kariyammana Agrahara, Bellandur, Bangalore, Karnataka 560037.",
  },
  {
    question: "How do I request the latest brochure?",
    answer:
      "Submit your name, mobile number and email address in the enquiry form and request the brochure. The sales team can share the latest available project brochure and related information.",
  },
  {
    question: "Which apartment configurations are available?",
    answer:
      "The supplied project information lists 2 BHK, 3 BHK, 3.5 BHK and 4 BHK apartment configurations. Current availability and unit details should be confirmed with the authorized sales team.",
  },
  {
    question: "Can I arrange a site visit?",
    answer:
      "Yes. Submit the form or call the sales team to request a site visit. Confirm the visit time, meeting point and route before travelling.",
  },
  {
    question: "How can I get the latest price list?",
    answer:
      "Use the enquiry form or call the sales team to request the latest unit-wise price list and cost sheet. Prices and availability may change, so obtain a current written quotation.",
  },
  {
    question: "What should I verify before booking?",
    answer:
      "Before booking, verify the developer identity, RERA registration, project approvals, title records, unit specifications, payment schedule and Agreement for Sale through official documents and independent professional advice.",
  },
  {
    question: "Can I get floor plan PDFs?",
    answer:
      "Yes. Request the latest floor plan PDFs through the contact form. Confirm the unit dimensions, carpet area and final layout against the official approved plans.",
  },
];

export default function ContactPage() {
  const schema = pageSchema(PAGE);
  schema["@graph"].push({
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="w-full bg-white">
        <PageHero title="Contact" />

        <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
          <header className="mb-8 border-b border-gray-200 pb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Contact Adarsh Willow Bay
            </h1>
            <p className="mt-3 text-sm text-gray-500">
              Project enquiries and site visit assistance
            </p>
          </header>

          <section className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-5">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">
              Contact Methods
            </h2>
            <div className="space-y-3 leading-7 text-gray-700">
              <p>
                Request current project details, apartment pricing, floor plans,
                brochure information or arrange a site visit through the
                Adarsh Willow Bay sales team.
              </p>
              <p>
                <Link
                  href={`tel:${phoneNumber}`}
                  className="font-medium text-primary hover:underline"
                >
                  Call +91 83174 52005
                </Link>
                {" "}or{" "}
                <Link
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-green-700 hover:underline"
                >
                  send a WhatsApp enquiry
                </Link>
                .
              </p>
            </div>
          </section>

          <div className="mb-8 flex justify-center">
            <LeadForm />
          </div>

          <div className="space-y-8 text-gray-700">
            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Project Location
              </h2>
              <div className="space-y-3 leading-7">
                <p>
                  Bellandur Lake Road, Kariyammana Agrahara, Bellandur,
                  Bangalore, Karnataka 560037.
                </p>
                <p>
                  <Link
                    href="/location"
                    className="font-medium text-primary hover:underline"
                  >
                    View the Adarsh Willow Bay location page
                  </Link>{" "}
                  for connectivity and nearby destinations.
                </p>
              </div>
            </section>

            {informationSections.map(({ title, paragraphs }) => (
              <section key={title}>
                <h2 className="mb-3 text-xl font-semibold text-gray-900">
                  {title}
                </h2>
                <div className="space-y-3 leading-7">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section>
              <h2 className="text-center text-2xl font-bold text-gray-900">
                Frequently Asked Questions
              </h2>
              <div className="my-4 h-px w-full bg-gray-200" />
              {faqs.map(({ question, answer }, index) => (
                <div key={question}>
                  <h3 className="mt-6 text-xl font-bold text-gray-900">
                    {index + 1}. {question}
                  </h3>
                  <p className="mt-3 leading-7">{answer}</p>
                </div>
              ))}
            </section>

            <section>
              <h2 className="mb-3 text-xl font-semibold text-gray-900">
                Website Information
              </h2>
              <div className="space-y-3 leading-7">
                <p>
                  This is an informational website managed by a RERA-authorized
                  real estate agent. Prices, availability and project details may
                  change. Verify all information through the authorized developer
                  and official documents before making a decision.
                </p>
                <p>
                  Website:{" "}
                  <Link
                    href={SITE_URL}
                    className="font-medium text-primary hover:underline"
                  >
                    {SITE_URL}
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

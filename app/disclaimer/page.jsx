import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SITE_URL, pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/disclaimer",
  name: "Disclaimer",
  title: "Disclaimer | Adarsh Willow Bay",
  description:
    "Read the Adarsh Willow Bay website disclaimer regarding project information, pricing, images, availability and third-party content.",
  keywords: [
    "Adarsh Willow Bay disclaimer",
    "website disclaimer",
    "project information disclaimer",
  ],
};

export const metadata = pageMetadata(PAGE);

const sections = [
  {
    title: "1. Informational Website",
    paragraphs: [
      "This website is not the official website of Adarsh Willow Bay or its developer. It is an informational portal managed by a RERA-authorized real estate agent for the purpose of providing general project-related information.",
      `The domain for this informational website is ${SITE_URL}/.`,
      "The information on this website is provided for general guidance only and does not constitute an offer, invitation, solicitation or guarantee of any service, apartment, price or transaction.",
    ],
  },
  {
    title: "2. Project Information",
    paragraphs: [
      "Project details, specifications, unit configurations, layouts, amenities, facilities, possession timelines, land area, tower counts and other descriptions are based on information currently available to the website operator.",
      "Such details may change as plans, approvals, registrations or developer disclosures are updated. Buyers must verify all project information through official documents, the developer and the applicable RERA portal before making any decision.",
    ],
  },
  {
    title: "3. Prices and Payments",
    paragraphs: [
      "Prices shown on this website are indicative and may change without prior notice. They are subject to availability, unit selection, applicable taxes, registration charges, statutory payments and the developer's latest price list.",
      "No payment should be made solely on the basis of information displayed on this website. Buyers should obtain a current, itemized cost sheet and written payment terms from the authorized developer or sales channel before transferring any money.",
    ],
  },
  {
    title: "4. Availability",
    paragraphs: [
      "Apartment availability, floor preferences, views, parking allocations and other inventory details cannot be guaranteed. Inventory may change at any time based on bookings, allotments, developer decisions or other commercial considerations.",
      "A unit is not reserved or allotted merely because information has been requested or a form has been submitted through this website.",
    ],
  },
  {
    title: "5. Images and Visual Content",
    paragraphs: [
      "Images, illustrations, videos, renderings, maps and architectural representations displayed on this website are for representational purposes only. They may not depict the final project, exact views, actual dimensions, materials, landscaping or completed condition.",
      "The final appearance and features of the project may differ from the visual content shown. Buyers should rely on approved plans and official documents for accurate information.",
    ],
  },
  {
    title: "6. No Legal or Financial Advice",
    paragraphs: [
      "Information on this website does not constitute legal, financial, investment, tax or real-estate advice. Any decision to purchase or invest should be made only after independent due diligence and consultation with qualified professionals.",
      "A qualified property lawyer should review title records, approvals, RERA registration, the Agreement for Sale and other relevant documents before any binding commitment is made.",
    ],
  },
  {
    title: "7. Accuracy and Updates",
    paragraphs: [
      "We make reasonable efforts to keep the website informative, but we do not guarantee that every statement is complete, accurate, current or free from error. Information may become outdated as project details or regulations change.",
      "We may update, remove or correct content without prior notice. The website operator is not responsible for decisions made solely on the basis of outdated or incomplete information.",
    ],
  },
  {
    title: "8. Third-Party Services and Links",
    paragraphs: [
      "This website may link to third-party websites, maps, social media platforms or service providers. We do not control or endorse their content, availability, policies or practices.",
      "Use of third-party services is at your own discretion and may be subject to the terms and privacy policies of those third parties.",
    ],
  },
  {
    title: "9. Data Sharing and Communications",
    paragraphs: [
      "Information submitted through this website may be shared with RERA-registered developers, authorized sales teams or channel partners for further processing and to respond to your enquiry.",
      "You may receive updates or information by phone, SMS, email or WhatsApp at the mobile number or email address provided. You may request to stop promotional communications using the contact options available on this website.",
    ],
  },
  {
    title: "10. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, the website operator will not be liable for any direct or indirect loss, damage, expense or inconvenience arising from reliance on information displayed on this website.",
      "This limitation applies to errors, omissions, interruptions, outdated information, third-party content, changes to project details, pricing or availability, or any action taken after using the website.",
    ],
  },
  {
    title: "11. Verification Required",
    paragraphs: [
      "Before proceeding with any enquiry, booking or purchase, verify the developer's identity, RERA registration, project approvals, title records, payment schedule, possession terms and all contractual obligations through official and independent sources.",
      "For accurate and current information about services, pricing, availability and other details, contact the authorized developer or sales representative directly.",
    ],
  },
];

export default function DisclaimerPage() {
  const schema = pageSchema(PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="w-full bg-white">
        <PageHero title="Disclaimer" />

        <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
          <header className="mb-8 border-b border-gray-200 pb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Disclaimer
            </h1>
            <p className="mt-3 text-sm text-gray-500">
              Effective date: December 12, 2026
            </p>
          </header>

          <div className="space-y-8 text-gray-700">
            {sections.map(({ title, paragraphs }) => (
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
          </div>

          <div className="mt-10 rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm leading-6 text-gray-600">
            <p>
              For details about how personal information is handled, read our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-primary hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

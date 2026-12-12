import Link from "next/link";
import PageHero from "@/components/PageHero";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/privacy-policy",
  name: "Privacy Policy",
  title: "Privacy Policy | Adarsh Willow Bay",
  description:
    "Read the Adarsh Willow Bay privacy policy to understand how information submitted through this website is collected, used, shared and protected.",
  keywords: [
    "Adarsh Willow Bay privacy policy",
    "privacy policy",
    "website privacy",
    "personal information",
  ],
};

export const metadata = pageMetadata(PAGE);

const sections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "This Privacy Policy explains how Adarsh Willow Bay (\"we,\" \"us,\" or \"our\") collects, uses, shares and protects personal information when you visit this website or submit an enquiry.",
      "By using this website, you acknowledge that you have read this Privacy Policy. If you do not agree with it, please do not submit personal information through this website.",
    ],
  },
  {
    title: "2. Information We Collect",
    paragraphs: [
      "We may collect personal information that you voluntarily provide when you request a brochure, download project information, ask for a callback or submit a contact form. This information may include your name, mobile number, email address, city, preferred apartment configuration and any other details you choose to provide.",
      "We may also collect limited technical information automatically when you visit the website, such as your browser type, device information, IP address, pages viewed, referring pages and the date and time of your visit. This information helps us maintain and improve the website.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    paragraphs: [
      "We use the information collected to respond to enquiries, provide requested project details, arrange callbacks, send updates about Adarsh Willow Bay and improve our website and customer service.",
      "We may use your information to comply with applicable legal obligations, prevent misuse or fraud, protect the security of the website and enforce our terms or other policies.",
    ],
  },
  {
    title: "4. Consent and Communications",
    paragraphs: [
      "When you submit your details through a form, you consent to being contacted by phone, SMS, email or WhatsApp regarding your enquiry, project information, offers or other relevant updates.",
      "You may request that we stop promotional communications by contacting us through the contact details provided on this website. We may still send messages that are required for an active enquiry or legally required communication.",
    ],
  },
  {
    title: "5. Information Sharing",
    paragraphs: [
      "We may share your information with RERA-registered developers, authorised sales teams, channel partners, service providers and other parties involved in responding to your enquiry or providing requested services.",
      "We may disclose information when required by law, court order or governmental authority, or when disclosure is reasonably necessary to protect our rights, property, users or the public.",
      "We do not sell personal information for unrelated advertising purposes.",
    ],
  },
  {
    title: "6. Cookies and Similar Technologies",
    paragraphs: [
      "This website may use cookies or similar technologies to support basic functionality, remember preferences and understand how visitors use the website. You can control cookies through your browser settings, although disabling some cookies may affect website functionality.",
      "Third-party tools used on this website may process technical information under their own privacy policies. We encourage you to review the policies of any third-party service you interact with.",
    ],
  },
  {
    title: "7. Data Security and Retention",
    paragraphs: [
      "We take reasonable administrative and technical measures to protect personal information from unauthorised access, loss, misuse or alteration. However, no internet transmission or electronic storage method can be guaranteed to be completely secure.",
      "We retain personal information only for as long as reasonably necessary to respond to your enquiry, fulfil the purposes described in this policy, meet legal obligations or resolve disputes.",
    ],
  },
  {
    title: "8. Your Choices and Rights",
    paragraphs: [
      "You may request access to, correction of or deletion of your personal information, subject to applicable law and legitimate retention requirements. You may also withdraw consent for promotional communications where consent is the basis for processing.",
      "To make a request, use the contact information shown on this website. We may need to verify your identity before completing your request.",
    ],
  },
  {
    title: "9. Third-Party Links",
    paragraphs: [
      "This website may contain links to third-party websites, maps or social media platforms. Their privacy practices are not controlled by this Privacy Policy, and we are not responsible for their content or data handling.",
    ],
  },
  {
    title: "10. Children's Privacy",
    paragraphs: [
      "This website is not intended for children under 18 years of age. We do not knowingly collect personal information from children. If you believe that a child has submitted personal information through this website, please contact us so that we can take appropriate action.",
    ],
  },
  {
    title: "11. Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. The revised policy will be posted on this page with an updated effective date.",
    ],
  },
  {
    title: "12. Contact Us",
    paragraphs: [
      "If you have questions about this Privacy Policy or wish to exercise a privacy-related choice, please use the contact details or enquiry form available on this website.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const schema = pageSchema(PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main className="w-full bg-white">
        <PageHero title="Privacy Policy" />

        <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
          <header className="mb-8 border-b border-gray-200 pb-6 text-center">
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Privacy Policy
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
              For project enquiries, visit the{" "}
              <Link href="/" className="font-medium text-primary hover:underline">
                Adarsh Willow Bay homepage
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

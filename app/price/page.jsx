import BlogSection from "@/components/BlogsSection";
import PricePage from "./PricePage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/price",
  name: "Price",
  title: "Adarsh Willow Bay Price | 2, 3, 3.5 & 4 BHK | ₹2.07 Cr*",
  description:
    "Check indicative Adarsh Willow Bay prices from ₹2.07 Cr to ₹5.04 Cr for 2, 3, 3.5 and 4 BHK apartments on Bellandur Lake Road, including sizes, cost sheet and payment guidance.",
  keywords: [
    "Adarsh Willow Bay",
    "Adarsh Willow Bay price",
    "Adarsh Willow Bay price list",
    "Adarsh Willow Bay cost sheet",
    "Adarsh Willow Bay 2 BHK price",
    "Adarsh Willow Bay 3 BHK price",
    "Adarsh Willow Bay 3.5 BHK price",
    "Adarsh Willow Bay 4 BHK price",
  ],
  image: {
    url: "/images/costing-details.webp",
    width: 320,
    height: 174,
    alt: "Adarsh Willow Bay cost sheet and price details",
  },
};

// FAQ schema – keep in sync with the FAQ section in PricePage.jsx
const FAQS = [
  {
    q: "What is the starting price of Adarsh Willow Bay?",
    a: "The indicative starting price is ₹2.07 Cr for a 2 BHK apartment.",
  },
  {
    q: "What is the highest apartment price at Adarsh Willow Bay?",
    a: "The indicative starting price for 4 BHK apartments is ₹5.04 Cr.",
  },
  {
    q: "What are the apartment configurations available?",
    a: "The project offers proposed 2, 3, 3.5 and 4 BHK apartment configurations.",
  },
  {
    q: "What is the size range of apartments?",
    a: "Apartment sizes range from approximately 1,150 sq. ft. to 4,000 sq. ft.",
  },
  {
    q: "What is the price of a 2 BHK apartment?",
    a: "The indicative starting price of a 2 BHK apartment is ₹2.07 Cr.",
  },
  {
    q: "What is the price of a 3 BHK apartment?",
    a: "The indicative starting price of a 3 BHK apartment is ₹2.88 Cr.",
  },
  {
    q: "What is the price of a 3.5 BHK apartment?",
    a: "The indicative starting price of a 3.5 BHK apartment is ₹3.78 Cr.",
  },
  {
    q: "What is the price of a 4 BHK apartment?",
    a: "The indicative starting price of a 4 BHK apartment is ₹5.04 Cr.",
  },
  {
    q: "What is the price per square foot at Adarsh Willow Bay?",
    a: "The confirmed developer base rate per sq. ft. has not been provided. Buyers should request a unit-specific quotation.",
  },
  {
    q: "Does the apartment price include GST and registration?",
    a: "GST, stamp duty and registration charges may be additional. Buyers should check the detailed cost sheet.",
  },
  {
    q: "What payment plan is available?",
    a: "The official payment schedule has not been confirmed. Buyers should request the latest payment plan from the developer.",
  },
  {
    q: "Are home loans available for Adarsh Willow Bay?",
    a: "Home loan availability depends on the lender's project assessment and the buyer's financial eligibility.",
  },
  {
    q: "What is the expected possession date?",
    a: "The proposed possession timeline for Adarsh Willow Bay is 2031.",
  },
  {
    q: "How can I get the Adarsh Willow Bay cost sheet?",
    a: "Interested buyers can contact the sales team or an authorised channel partner to request the latest unit-wise cost sheet and payment details.",
  },
  {
    q: "How can I book an apartment at Adarsh Willow Bay?",
    a: "Contact the sales team to check availability, current pricing, booking terms and the required documentation before proceeding.",
  },
];

export const metadata = pageMetadata(PAGE);

export default function Page() {
  const schema = pageSchema(PAGE);
  schema["@graph"].push({
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PricePage />
      <BlogSection/>
    </>
  );
}

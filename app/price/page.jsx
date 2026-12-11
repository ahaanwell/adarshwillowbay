import BlogSection from "@/components/BlogsSection";
import PricePage from "./PricePage";
import { pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/price",
  name: "Price",
  title: "Adarsh Willow Bay Price for 2, 3, 3.5 & 4 BHK",
  description:
    "Check Adarsh Willow Bay prices from ₹2.07 Cr for 2, 3, 3.5 & 4 BHK apartments on Bellandur Lake Road, including sizes and cost-sheet guidance.",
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
    q: "What is the price of Adarsh Willow Bay apartments?",
    a: "The homepage lists starting prices from ₹2.07 Cr for 2 BHK, ₹2.88 Cr for 3 BHK, ₹3.78 Cr for 3.5 BHK and ₹5.04 Cr for 4 BHK apartments. Buyers should request the latest official price sheet for unit-specific pricing.",
  },
  {
    q: "What is the Adarsh Willow Bay 2 BHK apartment price?",
    a: "The homepage lists a starting price of ₹2.07 Cr for 2 BHK apartments sized 1,150–1,350 sq. ft. Buyers should obtain a unit-specific quotation from the developer.",
  },
  {
    q: "What is the Adarsh Willow Bay 3 BHK apartment price?",
    a: "The homepage lists a starting price of ₹2.88 Cr for 3 BHK apartments sized 1,600–1,950 sq. ft. The final cost should be confirmed through the latest official price sheet.",
  },
  {
    q: "What is the Adarsh Willow Bay 3.5 BHK apartment price?",
    a: "The homepage lists a starting price of ₹3.78 Cr for 3.5 BHK apartments sized 2,100–2,600 sq. ft. Buyers should obtain the latest official unit-specific quotation.",
  },
  {
    q: "What is the Adarsh Willow Bay 4 BHK apartment price?",
    a: "The homepage lists a starting price of ₹5.04 Cr for 4 BHK apartments sized 2,800–4,000 sq. ft.",
  },
  {
    q: "What is the Adarsh Willow Bay price list based on apartment size?",
    a: "The homepage lists 2 BHK apartments of 1,150–1,350 sq. ft., 3 BHK apartments of 1,600–1,950 sq. ft., 3.5 BHK apartments of 2,100–2,600 sq. ft., and 4 BHK apartments of 2,800–4,000 sq. ft.",
  },
  {
    q: "What additional charges should buyers consider when calculating the Adarsh Willow Bay price?",
    a: "Depending on applicable regulations and the purchase terms, additional costs may include stamp duty, registration charges, applicable GST, maintenance deposits, parking charges and utility-related fees. Buyers should request a written cost sheet to confirm which charges apply.",
  },
  {
    q: "Does the Adarsh Willow Bay price include parking and maintenance charges?",
    a: "The supplied project information does not confirm whether parking and maintenance charges are included in the apartment price. Buyers should request a written quotation specifying the included items and any additional charges.",
  },
  {
    q: "What is the payment plan for Adarsh Willow Bay apartments?",
    a: "The payment plan has not been provided in the supplied project information. Buyers should request the official payment schedule, booking terms, cancellation conditions and refund policy before making any payment.",
  },
  {
    q: "What is the possession date of Adarsh Willow Bay?",
    a: "The homepage lists 2031 as the proposed possession year. Buyers should verify this timeline against the applicable official project documents and RERA records before making financial commitments.",
  },
  {
    q: "How can buyers get the latest Adarsh Willow Bay price list?",
    a: "Buyers can request the latest official price sheet and unit availability details from the project representative. The quotation should specify the apartment number, configuration, super built-up area, carpet area, additional charges and payment schedule.",
  },
];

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

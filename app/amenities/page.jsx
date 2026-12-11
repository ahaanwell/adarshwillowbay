import BlogSection from "@/components/BlogsSection";
import AmenitiesPage from "./AmenitiesPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/amenities",
  name: "Amenities",
  title: "Adarsh Willow Bay Amenities | 40+ Facilities | Clubhouse",
  description:
    "Explore proposed Adarsh Willow Bay amenities, including a 50,000 sq. ft. clubhouse, more than 40 indoor and outdoor facilities, 1,636 parking spaces and approximately 80% open space.",
  keywords: [
    "Adarsh Willow Bay",
    "Adarsh Willow Bay amenities",
    "Adarsh Willow Bay clubhouse",
    "Adarsh Willow Bay swimming pool",
    "Adarsh Willow Bay facilities",
    "Adarsh Willow Bay lifestyle",
  ],
  image: {
    url: "/images/banners/adarsh-willow-bay.webp",
    width: 1200,
    height: 720,
    alt: "Adarsh Willow Bay residential community and landscaped amenities",
  },
};

// FAQ schema – keep in sync with the FAQ section in AmenitiesPage.jsx
const FAQS = [
  {
    q: "How many amenities are there at Adarsh Willow Bay?",
    a: "Adarsh Willow Bay is planned with more than 40 indoor and outdoor amenities. The final list of individual facilities should be checked in the latest project brochure.",
  },
  {
    q: "What are the main amenities at Adarsh Willow Bay?",
    a: "The project is planned with a 50,000 sq. ft. clubhouse and more than 40 indoor and outdoor lifestyle amenities. The final brochure will confirm the individual facilities.",
  },
  {
    q: "Does Adarsh Willow Bay have a clubhouse?",
    a: "Yes. The project details specify a proposed 50,000 sq. ft. clubhouse as a key shared lifestyle facility.",
  },
  {
    q: "Are there indoor and outdoor amenities?",
    a: "Yes. More than 40 indoor and outdoor amenities are proposed as part of the project's lifestyle planning.",
  },
  {
    q: "How much open space is planned at Adarsh Willow Bay?",
    a: "Approximately 80% of the project area is stated to be planned as open space. Buyers should verify the final approved layout for its exact distribution.",
  },
  {
    q: "Are there amenities for children?",
    a: "The project is planned with a range of indoor and outdoor lifestyle facilities. The specific children's play areas and activity facilities should be confirmed in the official amenity schedule.",
  },
  {
    q: "Are there facilities for senior citizens?",
    a: "The project has a broad proposed amenity programme. Dedicated senior citizen facilities, seating areas and other age-specific features should be verified from the final brochure.",
  },
  {
    q: "What is the clubhouse size at Adarsh Willow Bay?",
    a: "The proposed clubhouse covers approximately 50,000 sq. ft.",
  },
  {
    q: "Does Adarsh Willow Bay have sports facilities?",
    a: "The project is planned with indoor and outdoor amenities. The exact sports facilities and activity areas should be confirmed through the latest official amenity plan.",
  },
  {
    q: "How many parking spaces are proposed?",
    a: "The project details indicate 1,636 proposed car parking spaces. The final allocation and parking arrangements should be checked in the sale documents.",
  },
  {
    q: "Where is Adarsh Willow Bay located?",
    a: "The project is located on Bellandur Lake Road, Kariyammana Agrahara, Bellandur, Bangalore, Karnataka 560037.",
  },
  {
    q: "How can buyers verify the amenities?",
    a: "Buyers should review the latest project brochure, RERA registration details, sanctioned plans and approved amenity schedule to confirm the facilities included in the project.",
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
      <AmenitiesPage />
      <BlogSection/>
    </>
  );
}

import BlogSection from "@/components/BlogsSection";
import AmenitiesPage from "./AmenitiesPage";
import { pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/amenities",
  name: "Amenities",
  title: "Adarsh Willow Bay Amenities: Luxury Facilities List",
  description:
    "Explore Adarsh Willow Bay amenities, including a proposed 50,000 sq. ft. clubhouse, 40+ facilities and approximately 80% open space.",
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
    q: "How many amenities are planned at Adarsh Willow Bay?",
    a: "According to the project website, Adarsh Willow Bay is planned with more than 40 amenities. Buyers should refer to the latest official amenity schedule for the complete list of facilities.",
  },
  {
    q: "What is the clubhouse size at Adarsh Willow Bay?",
    a: "The project website reports an approximately 50,000 sq. ft. clubhouse. The final layout and facilities should be verified through the developer's official project documents.",
  },
  {
    q: "What is the open space percentage at Adarsh Willow Bay?",
    a: "According to the supplied project details, Adarsh Willow Bay has approximately 80% open space. Buyers should verify this figure against the approved site plan and clarify which areas are included.",
  },
  {
    q: "What fitness amenities are available at Adarsh Willow Bay?",
    a: "The homepage refers to 40+ indoor and outdoor amenities, including a clubhouse, but does not provide a verified individual fitness list. Buyers should check the official amenity schedule for the gymnasium, swimming pool, yoga facilities and jogging track.",
  },
  {
    q: "What facilities are included in the Adarsh Willow Bay clubhouse?",
    a: "The homepage reports a proposed 50,000 sq. ft. clubhouse with more than 40 indoor and outdoor amenities. Buyers should request the latest clubhouse layout to verify individual recreational and community spaces.",
  },
  {
    q: "Does Adarsh Willow Bay have sports facilities?",
    a: "The homepage confirms 40+ proposed indoor and outdoor amenities but does not identify every sports facility. Buyers should consult the official amenity list for indoor games, badminton courts and other sports areas.",
  },
  {
    q: "What outdoor amenities are planned at Adarsh Willow Bay?",
    a: "The homepage reports approximately 80% open space and 40+ proposed amenities. Buyers should review the approved landscape plan for gardens, walking pathways, seating areas and recreational spaces.",
  },
  {
    q: "Does Adarsh Willow Bay offer amenities for children and families?",
    a: "The homepage confirms 40+ proposed amenities but does not identify every children's or family facility. Buyers should check the official amenity schedule for playgrounds, activity areas and other family-oriented facilities.",
  },
  {
    q: "What security and essential facilities are provided at Adarsh Willow Bay?",
    a: "The supplied project details do not specify the complete security and building-service provisions. Buyers should verify CCTV surveillance, access control, fire safety systems, lifts, parking and power backup through the relevant project specifications.",
  },
  {
    q: "How can buyers verify the Adarsh Willow Bay amenities list before booking?",
    a: "Buyers should request the latest official amenity schedule, clubhouse plan, landscape layout and approved building specifications. They should also confirm which facilities will be ready at possession and whether any maintenance or usage charges apply.",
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
      <AmenitiesPage />
      <BlogSection/>
    </>
  );
}

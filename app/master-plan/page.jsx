import BlogSection from "@/components/BlogsSection";
import MasterPlanPage from "./MasterPlanPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/master-plan",
  name: "Master Plan",
  title: "Adarsh Willow Bay Master Plan | 7 Towers, 18 Blocks",
  description:
    "Explore the proposed Adarsh Willow Bay master plan across 19 acres, including 7 towers, 18 blocks, 1,109 apartments, open spaces, clubhouse, parking and amenities.",
  keywords: [
    "Adarsh Willow Bay",
    "Adarsh Willow Bay master plan",
    "Adarsh Willow Bay site plan",
    "Adarsh Willow Bay layout",
    "Adarsh Willow Bay towers",
    "Adarsh Willow Bay 19 acres",
  ],
  image: { url: "/images/master-plan.webp", width: 1250, height: 750, alt: "Adarsh Willow Bay master plan" },
};

// FAQ schema – keep in sync with the FAQ section in MasterPlanPage.jsx
const FAQS = [
  {
    q: "What does the Adarsh Willow Bay Master Plan show?",
    a: "The master plan shows the proposed 19-acre development with 7 towers, 18 blocks, internal circulation, open spaces, clubhouse, parking and community amenity areas.",
  },
  {
    q: "How many towers are there in the Adarsh Willow Bay master plan?",
    a: "The project is planned with 7 residential towers and 18 blocks.",
  },
  {
    q: "How many apartments are planned in Adarsh Willow Bay?",
    a: "The project is planned with approximately 1,109 apartments.",
  },
  {
    q: "How much open space is planned in Adarsh Willow Bay?",
    a: "Approximately 80% open space is stated as part of the project planning.",
  },
  {
    q: "Where is the clubhouse located in the Adarsh Willow Bay Master Plan?",
    a: "A 50,000 sq. ft. clubhouse is planned within the development. Buyers should refer to the latest master plan drawing for its exact location.",
  },
  {
    q: "Does the Adarsh Willow Bay Master Plan include parking?",
    a: "Yes. The project information indicates 1,636 proposed parking spaces, with basement parking planned for residents.",
  },
  {
    q: "What apartment configurations are included in the master plan?",
    a: "The proposed apartment configurations include 2, 3, 3.5 and 4 BHK homes.",
  },
  {
    q: "What is the total land area of Adarsh Willow Bay?",
    a: "Adarsh Willow Bay is planned across approximately 19 acres.",
  },
  {
    q: "What is the building structure of Adarsh Willow Bay?",
    a: "The proposed building structure consists of 2 basements, a ground floor and 13 upper floors.",
  },
  {
    q: "How many apartments are planned on each floor?",
    a: "The supplied project details indicate 4 apartments per floor.",
  },
  {
    q: "How many amenities are planned at Adarsh Willow Bay?",
    a: "The project is planned with more than 40 indoor and outdoor amenities.",
  },
  {
    q: "Why should buyers check the master plan before booking?",
    a: "Buyers should review the master plan to understand tower placement, open-space distribution, clubhouse access, parking arrangements, internal roads and the location of shared amenities.",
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
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}

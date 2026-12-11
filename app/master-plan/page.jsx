import BlogSection from "@/components/BlogsSection";
import MasterPlanPage from "./MasterPlanPage";
import { pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/master-plan",
  name: "Master Plan",
  title: "Adarsh Willow Bay Master Plan, Towers and Layout",
  description:
    "Explore the Adarsh Willow Bay Master Plan, including site layout, tower distribution, open spaces, clubhouse, apartment configurations and key details to verify.",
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
    q: "What is the total land area of Adarsh Willow Bay?",
    a: "The homepage describes Adarsh Willow Bay as a 19-acre residential development in Bellandur, East Bangalore. Buyers should verify the final land area against the official project documents.",
  },
  {
    q: "How many apartments are planned in Adarsh Willow Bay?",
    a: "The homepage lists 1,109 apartments across 7 towers comprising 18 blocks. The final unit count should be confirmed through the approved master plan and official project records.",
  },
  {
    q: "How many towers are there in the Adarsh Willow Bay Master Plan?",
    a: "The homepage lists 7 residential towers comprising 18 blocks. Buyers should confirm the final tower configuration using the latest official master plan.",
  },
  {
    q: "What is the building structure mentioned in the Adarsh Willow Bay Master Plan?",
    a: "The homepage describes a structure comprising two basement levels, a ground floor and 13 upper floors. Buyers should verify the configuration through the latest official master plan.",
  },
  {
    q: "What percentage of open space is planned at Adarsh Willow Bay?",
    a: "The project website reports approximately 80% open space. Buyers should check the approved site layout to understand how this percentage is calculated and which areas are included.",
  },
  {
    q: "What is the clubhouse size in the Adarsh Willow Bay Master Plan?",
    a: "The project website reports a clubhouse measuring approximately 50,000 sq. ft. Its exact location, layout and facilities should be confirmed through the latest official master plan and amenity schedule.",
  },
  {
    q: "Which apartment configurations are available at Adarsh Willow Bay?",
    a: "The homepage lists 2, 3, 3.5 and 4 BHK apartments ranging from 1,150 to 4,000 sq. ft. Buyers should verify the final unit sizes against official floor plans.",
  },
  {
    q: "What details can buyers understand from the Adarsh Willow Bay Master Plan?",
    a: "The master plan can help buyers assess tower locations, internal roads, entry and exit points, landscaped areas, the clubhouse and shared facilities. The exact arrangement should be reviewed in the latest official site layout.",
  },
  {
    q: "How can buyers choose the right tower in Adarsh Willow Bay?",
    a: "Buyers should compare tower locations, apartment orientation, proximity to internal roads and shared facilities, and the surrounding buildings. Views, daylight, privacy and noise levels should also be evaluated using the relevant floor plans and site conditions.",
  },
  {
    q: "How can buyers verify the Adarsh Willow Bay Master Plan and approvals?",
    a: "Buyers should request the latest official master plan, tower-wise building plans, apartment floor plans and amenity schedule. They should also verify applicable approvals and RERA registration details through official records before making a purchase decision.",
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
      <MasterPlanPage />
      <BlogSection/>
    </>
  );
}

import BlogSection from "@/components/BlogsSection";
import FloorPlanPage from "./FloorPlanPage";
import { pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/floor-plans",
  name: "Floor Plan",
  title: "Adarsh Willow Bay Floor Plans: 2, 3, 3.5 & 4 BHK",
  description:
    "Explore Adarsh Willow Bay floor plans for 2, 3, 3.5 & 4 BHK apartments, with sizes from 1,150 to 4,000 sq. ft.",
  keywords: [
    "Adarsh Willow Bay",
    "Adarsh Willow Bay floor plan",
    "Adarsh Willow Bay 2 BHK floor plan",
    "Adarsh Willow Bay 3 BHK floor plan",
    "Adarsh Willow Bay 3.5 BHK floor plan",
    "Adarsh Willow Bay 4 BHK floor plan",
    "Adarsh Willow Bay unit plan",
  ],
  image: { url: "/images/floorplans/3bhk.webp", width: 720, height: 400, alt: "Adarsh Willow Bay 3 BHK floor plan" },
};

// FAQ schema – keep in sync with the FAQ section in FloorPlanPage.jsx
const FAQS = [
  {
    q: "What apartment configurations are available in the Adarsh Willow Bay Floor Plan?",
    a: "The homepage lists 2 BHK, 3 BHK, 3.5 BHK and 4 BHK apartments. Buyers should check the latest official floor plans to confirm the available configurations and unit layouts.",
  },
  {
    q: "What is the size of a 2 BHK apartment at Adarsh Willow Bay?",
    a: "The homepage lists 2 BHK apartments from 1,150 to 1,350 sq. ft. Buyers should verify exact dimensions and carpet area against the official apartment documents.",
  },
  {
    q: "What is the size of a 3 BHK apartment at Adarsh Willow Bay?",
    a: "The homepage lists 3 BHK apartments from 1,600 to 1,950 sq. ft. Buyers should verify exact dimensions and carpet area against the official apartment documents.",
  },
  {
    q: "What is the size of a 3.5 BHK apartment at Adarsh Willow Bay?",
    a: "The homepage lists 3.5 BHK apartments from 2,100 to 2,600 sq. ft. Buyers should verify exact dimensions and carpet area against the official apartment documents.",
  },
  {
    q: "What is the size of a 4 BHK apartment at Adarsh Willow Bay?",
    a: "The homepage lists 4 BHK apartments from 2,800 to 4,000 sq. ft. Buyers should verify exact dimensions and carpet area against the official apartment documents.",
  },
  {
    q: "What is the difference between carpet area and super built-up area at Adarsh Willow Bay?",
    a: "Carpet area refers to the usable floor area of an apartment as defined under applicable regulations. Super built-up area generally includes the carpet area, walls and an allocated share of common areas, as applicable. Buyers should verify the official area statement before comparing units.",
  },
  {
    q: "Does the Adarsh Willow Bay Floor Plan show exact room dimensions?",
    a: "The supplied project information provides apartment area ranges and configuration details but does not include detailed room dimensions. Buyers should request the latest official floor plans to confirm bedroom sizes, kitchen dimensions, bathroom positions and other layout details.",
  },
  {
    q: "Which Adarsh Willow Bay Floor Plan is suitable for a small family?",
    a: "A 2 BHK apartment may suit couples or small families, while a 3 BHK may provide additional flexibility for children, guests or a home office. The best option depends on household requirements, room dimensions and budget.",
  },
  {
    q: "What should buyers check in the Adarsh Willow Bay 4 BHK Floor Plan?",
    a: "Buyers should review bedroom dimensions, bathroom placement, the maid's room arrangement, storage options and movement between living spaces. The official drawing is necessary to confirm the exact layout and access arrangements.",
  },
  {
    q: "How can buyers choose the best apartment layout at Adarsh Willow Bay?",
    a: "Compare room dimensions, furniture placement, ventilation, storage, privacy, bathroom accessibility and everyday movement. Buyers should also consider future household needs and compare the official carpet areas of the available configurations.",
  },
  {
    q: "How can buyers verify the Adarsh Willow Bay Floor Plan and carpet area?",
    a: "Buyers should request the latest official apartment floor plan, carpet area statement and relevant project documents. They should cross-check the measurements, configuration and area details against the agreement and applicable regulatory records before booking.",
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
      <FloorPlanPage />
      <BlogSection/>
    </>
  );
}

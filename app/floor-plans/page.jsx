import BlogSection from "@/components/BlogsSection";
import FloorPlanPage from "./FloorPlanPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/floor-plans",
  name: "Floor Plan",
  title: "Adarsh Willow Bay Floor Plan |1 to 4 BHK | Layout Plan",
  description:
    "Adarsh Willow Bay Floor Plan offers spacious 1 to 4 BHK layouts. Explore detailed unit plans, dimensions, and carpet area for this luxury Bellandur Lake Road Apartments.",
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
    q: "What are the different apartment sizes available at Adarsh Willow Bay?",
    a: "Adarsh Willow Bay offers proposed 2, 3, 3.5 and 4 BHK apartments ranging from approximately 1,150 sq. ft. to 4,000 sq. ft.",
  },
  {
    q: "What are the configurations available at Adarsh Willow Bay?",
    a: "The project offers four configurations: 2 BHK, 3 BHK, 3.5 BHK and 4 BHK apartments.",
  },
  {
    q: "What is the size of the Adarsh Willow Bay 2 BHK floor plan?",
    a: "The 2 BHK apartments range from approximately 1,150 sq. ft. to 1,350 sq. ft.",
  },
  {
    q: "What is the size of the Adarsh Willow Bay 3 BHK floor plan?",
    a: "The 3 BHK apartments range from approximately 1,600 sq. ft. to 1,950 sq. ft.",
  },
  {
    q: "What is the size of the Adarsh Willow Bay 3.5 BHK floor plan?",
    a: "The 3.5 BHK apartments range from approximately 2,100 sq. ft. to 2,600 sq. ft.",
  },
  {
    q: "What is the size of the Adarsh Willow Bay 4 BHK floor plan?",
    a: "The 4 BHK apartments range from approximately 2,800 sq. ft. to 4,000 sq. ft.",
  },
  {
    q: "How many towers are there in Adarsh Willow Bay?",
    a: "The project is planned with 7 towers and 18 blocks.",
  },
  {
    q: "How many apartments are there on each floor?",
    a: "The proposed tower layout has 4 apartments per floor.",
  },
  {
    q: "What is the total land area of Adarsh Willow Bay?",
    a: "Adarsh Willow Bay is planned across approximately 19 acres.",
  },
  {
    q: "What is the floor plan efficiency of Adarsh Willow Bay?",
    a: "The stated floor plan efficiency is approximately 73%. Buyers should verify the calculation and area details against the final apartment plans.",
  },
  {
    q: "How much open space is planned at Adarsh Willow Bay?",
    a: "Approximately 80% open space is stated as part of the project planning.",
  },
  {
    q: "What is the floor structure of Adarsh Willow Bay?",
    a: "The proposed building structure comprises 2 basements, a ground floor and 13 upper floors.",
  },
  {
    q: "Is the Adarsh Willow Bay floor plan available in PDF format?",
    a: "Buyers should request the latest available floor plan PDF from the sales team to review the apartment layouts and dimensions.",
  },
  {
    q: "What should buyers check before selecting a floor plan?",
    a: "Buyers should compare room dimensions, balcony placement, kitchen and utility areas, apartment orientation, tower position and the final approved layout before booking.",
  },
  {
    q: "Where is Adarsh Willow Bay located?",
    a: "The project is located on Bellandur Lake Road, Kariyammana Agrahara, Bellandur, East Bangalore.",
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
      <FloorPlanPage />
      <BlogSection/>
    </>
  );
}

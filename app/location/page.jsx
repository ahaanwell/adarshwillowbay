import BlogSection from "@/components/BlogsSection";
import LocationPage from "./LocationPage";
import { pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/location",
  name: "Location",
  title: "Adarsh Willow Bay Location and Connectivity",
  description:
    "Explore Adarsh Willow Bay location on Bellandur Lake Road, including road connectivity, the upcoming metro, nearby IT hubs and local landmarks.",
  keywords: [
    "Adarsh Willow Bay",
    "Adarsh Willow Bay location",
    "Adarsh Willow Bay address",
    "Adarsh Willow Bay Bellandur Lake Road",
    "Adarsh Willow Bay connectivity",
    "Bellandur Lake Road apartments",
  ],
  image: {
    url: "/images/bellandur.webp",
    width: 1200,
    height: 675,
    alt: "Bellandur Lake Road and East Bangalore location",
  },
};

// FAQ schema – keep in sync with the FAQ section in LocationPage.jsx
const FAQS = [
  {
    q: "Where is Adarsh Willow Bay located in Bangalore?",
    a: "Adarsh Willow Bay is located on Bellandur Lake Road, Kariyammana Agrahara, Bellandur, Bengaluru, Karnataka – 560037. The project is situated in East Bangalore, an established residential and commercial corridor.",
  },
  {
    q: "What is the address of Adarsh Willow Bay?",
    a: "The address provided for Adarsh Willow Bay is Bellandur Lake Road, Kariyammana Agrahara, Bengaluru, Karnataka – 560037. Buyers should verify the exact project entrance and access road before visiting.",
  },
  {
    q: "What is the nearest landmark to Adarsh Willow Bay?",
    a: "Bellandur Lake is identified as a nearby landmark for Adarsh Willow Bay. Buyers can use the lake and surrounding locality as a reference point while confirming the exact project location through current maps.",
  },
  {
    q: "How is road connectivity from Adarsh Willow Bay?",
    a: "Adarsh Willow Bay is located in Bellandur, East Bangalore, where road connectivity serves residential neighborhoods, commercial areas and employment corridors. Actual travel times depend on the destination, traffic conditions, roadworks and the route taken.",
  },
  {
    q: "Is public transport available near Adarsh Willow Bay?",
    a: "The homepage identifies the upcoming Bellandur Metro Station on the Blue Line as approximately 2 km away. Buyers should check current routes, operational status and walking distances before making a decision.",
  },
  {
    q: "Are schools and hospitals located near Adarsh Willow Bay?",
    a: "The homepage does not include a verified list of nearby schools or hospitals. Buyers should identify suitable facilities and check actual travel times from the project site.",
  },
  {
    q: "Is Adarsh Willow Bay suitable for working professionals?",
    a: "Adarsh Willow Bay's location in Bellandur, East Bangalore, may be worth considering for professionals working in nearby employment corridors. Its suitability depends on the workplace location, daily commute, traffic conditions and access to public transport.",
  },
  {
    q: "What should families consider about the Adarsh Willow Bay location?",
    a: "Families should evaluate access to schools, hospitals, grocery stores, pharmacies and other essential services. Road safety, pedestrian access, street lighting, traffic and noise levels should also be assessed during a site visit.",
  },
  {
    q: "Does Bellandur Lake increase the investment potential of Adarsh Willow Bay?",
    a: "Bellandur Lake is a nearby landmark, but its presence alone does not guarantee better property appreciation or environmental conditions. Buyers should assess the surrounding environment, drainage, infrastructure, local property prices and rental demand before investing.",
  },
  {
    q: "What should buyers check before investing in Adarsh Willow Bay based on its location?",
    a: "Buyers should test commute times during peak hours, verify nearby essential services, check operational transport links, inspect road and drainage conditions, and compare purchase costs with local rental demand. Proposed infrastructure improvements should be verified through official sources before being considered in investment calculations.",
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
      <LocationPage />
      <BlogSection/>
    </>
  );
}

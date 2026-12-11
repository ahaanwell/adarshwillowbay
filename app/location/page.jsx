import BlogSection from "@/components/BlogsSection";
import LocationPage from "./LocationPage";
import { pageMetadata, pageSchema } from "@/lib/seo";

const PAGE = {
  path: "/location",
  name: "Location",
  title: "Adarsh Willow Bay Location | Bellandur Lake Road | Connectivity",
  description:
    "Explore the exact Adarsh Willow Bay location on Bellandur Lake Road, Bellandur, including Outer Ring Road, upcoming Blue Line metro, IT hubs, schools, hospitals and nearby destinations.",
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
    q: "Where exactly is Adarsh Willow Bay located?",
    a: "Adarsh Willow Bay is located on Bellandur Lake Road, Kariyammana Agrahara, Bellandur, East Bangalore, Karnataka 560037.",
  },
  {
    q: "How far is Adarsh Willow Bay from the Outer Ring Road?",
    a: "The Outer Ring Road is approximately 1.5 km from the project, based on the supplied connectivity details.",
  },
  {
    q: "How far is Adarsh Willow Bay from RMZ Ecoworld?",
    a: "RMZ Ecoworld is approximately 3 km from Adarsh Willow Bay.",
  },
  {
    q: "How far is Adarsh Willow Bay from Embassy Tech Village?",
    a: "Embassy Tech Village is approximately 4 km from the project.",
  },
  {
    q: "What is the nearest metro station to Adarsh Willow Bay?",
    a: "The upcoming Bellandur station on the Blue Line is the relevant proposed metro access point. It is approximately 2 km away according to the supplied project details. Its operational status should be checked before travel.",
  },
  {
    q: "How far is Adarsh Willow Bay from Marathahalli?",
    a: "Marathahalli is approximately 5 km from the project.",
  },
  {
    q: "How far is Adarsh Willow Bay from Whitefield?",
    a: "Whitefield is approximately 12 km from Adarsh Willow Bay.",
  },
  {
    q: "How far is Kempegowda International Airport from Adarsh Willow Bay?",
    a: "The airport is approximately 40 km from the project, based on the supplied connectivity details. The actual travel time depends on traffic and route conditions.",
  },
  {
    q: "Is Adarsh Willow Bay location good for IT professionals?",
    a: "Yes. The project is located close to the Bellandur technology corridor, including RMZ Ecoworld, RMZ Ecospace and Embassy Tech Village.",
  },
  {
    q: "Are schools and hospitals available near Adarsh Willow Bay?",
    a: "Yes. Bellandur and nearby localities have schools such as Patel Public School, Neev Academy and ORCHIDS, along with hospitals including Sakra World Hospital, Manipal Hospitals and Cloudnine.",
  },
  {
    q: "Are shopping malls available near Adarsh Willow Bay?",
    a: "Yes. Soul Space Spirit Centro Mall is in Bellandur, while Market Square Mall, Nexus Koramangala Mall and other shopping destinations are accessible from the wider area.",
  },
  {
    q: "Is Bellandur a good residential location?",
    a: "Bellandur is an established residential locality with access to major employment centres, schools, hospitals and retail destinations. Buyers should also evaluate peak-hour traffic and local environmental conditions.",
  },
  {
    q: "Is the Blue Line metro operational near Adarsh Willow Bay?",
    a: "The Blue Line is an upcoming metro corridor along the Outer Ring Road. Buyers should check the latest BMRCL updates for the operational status of the Bellandur station.",
  },
  {
    q: "What is the PIN code of Adarsh Willow Bay?",
    a: "The project address provided is in Bellandur, Bangalore, Karnataka 560037.",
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
      <LocationPage />
      <BlogSection/>
    </>
  );
}

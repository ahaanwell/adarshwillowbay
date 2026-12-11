import AboutDeveloperSection from "@/components/AboutDeveloper";
import AmenitiesSection from "@/components/AmenitiesSection";
import BlogSection from "@/components/BlogsSection";
import BellandurSection from "@/components/BellandurSection";
import BangaloreSection from "@/components/BangaloreSection";
import EMICalculator from "@/components/Emicalculator";
import FaqSection from "@/components/FaqSection";
import FloorPlanSection from "@/components/FloorPlanSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LocationSection from "@/components/LocationSection";
import MasterPlanSection from "@/components/MasterPlanSection";
import OverviewSection from "@/components/OverviewSection";
import PriceListSection from "@/components/PriceListSection";
import ProjectHighlights from "@/components/ProjectHighlights";
import RERASection from "@/components/RERASection";
import { SITE_URL, HOME_TITLE, HOME_DESCRIPTION, projectNode } from "@/lib/seo";

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#project` },
      primaryImageOfPage: `${SITE_URL}/images/banners/adarshwillowbay.webp`,
    },

    projectNode,

    // FAQ schema – matches components/FaqSection.jsx
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Where is Adarsh Willow Bay located?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Adarsh Willow Bay is described as a proposed residential apartment development on Bellandur Lake Road, Kariyammana Agrahara, Bellandur, Bengaluru, Karnataka – 560037. Its location in East Bangalore offers access to residential neighbourhoods, workplaces and everyday services. Buyers should verify the exact site entrance and approach roads before visiting.",
          },
        },
        {
          "@type": "Question",
          name: "Who is the developer of Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The project is associated with Adarsh Developers, also referred to as Adarsh Group in the available project information. Prospective buyers should verify the legal name of the promoter through the relevant project documents and Karnataka RERA records before entering into a transaction.",
          },
        },
        {
          "@type": "Question",
          name: "What types of apartments are planned at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage describes four apartment configurations: 2 BHK, 3 BHK, 3.5 BHK and 4 BHK. The final availability, layouts, room dimensions and specifications should be confirmed using the latest approved floor plans and official sales documents.",
          },
        },
        {
          "@type": "Question",
          name: "What is the total land area of Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage describes Adarsh Willow Bay as a 19-acre residential development. Buyers should compare this figure with the land extent disclosed in the sanctioned master plan and applicable registration documents.",
          },
        },
        {
          "@type": "Question",
          name: "How many apartments are planned at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage lists 1,109 residential apartments across 7 towers comprising 18 blocks. Buyers should confirm the final unit count through the approved project plans and official disclosures.",
          },
        },
        {
          "@type": "Question",
          name: "What are the apartment sizes at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage lists the following apartment sizes: 2 BHK: 1,150–1,350 sq. ft.; 3 BHK: 1,600–1,950 sq. ft.; 3.5 BHK: 2,100–2,600 sq. ft.; 4 BHK: 2,800–4,000 sq. ft. Buyers should verify the area of each available unit and distinguish super built-up area from carpet area before comparing prices.",
          },
        },
        {
          "@type": "Question",
          name: "What is the price of apartments at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage lists starting prices of ₹2.07 Cr for 2 BHK, ₹2.88 Cr for 3 BHK, ₹3.78 Cr for 3.5 BHK and ₹5.04 Cr for 4 BHK apartments. Buyers should request the latest official price list and an itemised cost sheet covering applicable taxes, registration expenses, parking charges and other contractual payments.",
          },
        },
        {
          "@type": "Question",
          name: "Is Adarsh Willow Bay RERA registered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage states that the RERA number is coming soon. Buyers should search the official Karnataka RERA portal at https://rera.karnataka.gov.in/ and confirm the promoter's identity and registration details before committing money.",
          },
        },
        {
          "@type": "Question",
          name: "Is Adarsh Willow Bay currently in the pre-launch stage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage describes Adarsh Willow Bay as a pre-launch residential project. Buyers should confirm the current launch and booking status directly with the authorised developer and check applicable registration requirements.",
          },
        },
        {
          "@type": "Question",
          name: "What is the expected possession date of Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The homepage lists 2031 as the proposed possession year. Buyers should verify the declared completion date and possession terms in the sale agreement and applicable official records.",
          },
        },
        {
          "@type": "Question",
          name: "What amenities are proposed at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Project-related information describes a clubhouse of approximately 50,000 sq. ft. and more than 40 proposed amenities. Facilities mentioned include a swimming pool, gymnasium, yoga room, landscaped areas, children's play areas and community spaces. Buyers should confirm the final amenity list, specifications and delivery commitments against the approved plans and contractual documents.",
          },
        },
        {
          "@type": "Question",
          name: "How much open space is planned at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The project website reports approximately 80% open space. Buyers should verify how this figure is calculated and what it includes by reviewing the sanctioned master plan, landscaping layout and official project disclosures. The advertised percentage alone does not establish the amount of usable recreational space available to residents.",
          },
        },
        {
          "@type": "Question",
          name: "What is the location advantage of Adarsh Willow Bay in Bellandur?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bellandur is an established East Bangalore locality with residential areas, employment districts and everyday services. The suitability of Adarsh Willow Bay's location will depend on the buyer's workplace, commuting route, access to schools and hospitals, and travel requirements. Visiting the site and checking peak-hour traffic can help assess practical connectivity.",
          },
        },
        {
          "@type": "Question",
          name: "Can buyers submit an EOI for Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The project information refers to an EOI stage, but the current status and terms have not been independently confirmed. Before submitting an Expression of Interest, buyers should establish whether the process is officially open, whether any payment is requested, the applicable refund conditions and the legal status of the project. An EOI should not be assumed to guarantee a particular apartment, price or allotment priority.",
          },
        },
        {
          "@type": "Question",
          name: "Is a home loan available for Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Home loan availability depends on the buyer's financial eligibility, the lender's assessment and the property's documentation. Buyers should obtain confirmation directly from the relevant bank or housing finance company. They should not assume that a lender has approved the project without written confirmation.",
          },
        },
        {
          "@type": "Question",
          name: "What documents should buyers verify before purchasing an apartment at Adarsh Willow Bay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Buyers should request and review the applicable title and ownership records, sanctioned building plans, land and development permissions, RERA registration and disclosures, apartment specifications, cost sheet and Agreement for Sale. A qualified property lawyer can assess the documents and identify any inconsistencies before a purchase commitment is made.",
          },
        },
        {
          "@type": "Question",
          name: "Is Adarsh Willow Bay suitable for investment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The project may be considered by buyers evaluating residential property in Bellandur, but its investment suitability depends on the verified purchase price, legal status, final specifications, competing developments, rental demand and ongoing ownership costs. Future appreciation or rental returns cannot be guaranteed. Buyers should conduct independent financial and legal due diligence.",
          },
        },
        {
          "@type": "Question",
          name: "How can buyers obtain the Adarsh Willow Bay brochure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Buyers can request the latest available brochure through the developer's authorised channel. They should check the publication date and compare the stated apartment sizes, master plan, amenities and possession timeline with official project documents. Promotional material should not replace sanctioned plans, registration records or contractual commitments.",
          },
        },
      ],
    },
  ],
};



export default function Home() {
  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
    />
    <HeroSection/>
    <OverviewSection/>
    <ProjectHighlights/>
    <PriceListSection/>
    <EMICalculator/>
    <FloorPlanSection/>
    <MasterPlanSection/>
    <AmenitiesSection/>
    <GallerySection/>
    <LocationSection/>
    <BellandurSection/>
    <BangaloreSection/>
    <RERASection/>
    <AboutDeveloperSection/>
    <FaqSection/>
    <BlogSection/>
    </>
  );
}

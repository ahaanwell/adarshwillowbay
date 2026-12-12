import BlogSection from "@/components/BlogsSection";
import DownloadActions from "@/components/DownloadActions";
import GallerySection from "@/components/GallerySection";
import PageHero from "@/components/PageHero";
import { pageMetadata, pageSchema } from "@/lib/seo";
import Image from "next/image";

const PAGE = {
  path: "/gallery",
  name: "Gallery",
  title: "Adarsh Willow Bay Gallery | Photos & Virtual Tour",
  description:
    "Explore Adarsh Willow Bay gallery images, proposed towers, interiors, clubhouse visuals and project views in Bellandur, Bangalore.",
  keywords: [
    "Adarsh Willow Bay gallery",
    "Adarsh Willow Bay photos",
    "Adarsh Willow Bay virtual tour",
    "Adarsh Willow Bay image gallery",
  ],
};

export const metadata = pageMetadata(PAGE);

const FAQS = [
  {
    q: "What can I see in the Adarsh Willow Bay gallery?",
    a: "The gallery includes project banner visuals, proposed township views, residential tower images, apartment interiors and clubhouse imagery.",
  },
  {
    q: "Are the images shown on this page final photographs?",
    a: "Some images are representational, conceptual or illustrative. Buyers should verify the final appearance, specifications and facilities through official project documents.",
  },
  {
    q: "Does the gallery show apartment interiors?",
    a: "Yes. The gallery includes representative living room and apartment interior visuals. The final layout, finishes and furniture placement may differ.",
  },
  {
    q: "Can I request a virtual tour?",
    a: "You can submit the enquiry form on this website to request the latest available project walkthrough or virtual presentation.",
  },
  {
    q: "How many towers are planned at Adarsh Willow Bay?",
    a: "The supplied project information describes 7 towers and 18 blocks.",
  },
  {
    q: "What apartment configurations are shown in the project information?",
    a: "The project information lists 2 BHK, 3 BHK, 3.5 BHK and 4 BHK apartment configurations.",
  },
  {
    q: "Does the gallery show the clubhouse?",
    a: "The gallery includes a representative clubhouse and pool-area visual. The final clubhouse facilities should be confirmed from the latest approved project information.",
  },
  {
    q: "How can I get the latest project images?",
    a: "Use the enquiry form or contact the sales team to request the latest available brochure, project visuals and construction updates.",
  },
];

export default function GalleryPage() {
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

      <main className="w-full bg-white px-4 md:px-0">
        <PageHero title="Gallery" />

        <div className="mx-auto max-w-5xl py-10">
          <h1 className="mb-2 text-center text-2xl font-bold text-gray-800">
            Adarsh Willow Bay Gallery
          </h1>
          <div className="mb-6 h-px w-full bg-gray-200" />
          <DownloadActions />

          <div className="mt-6 space-y-6 text-gray-800">
            <p>
              The <strong>Adarsh Willow Bay Gallery</strong> brings together
              representative project views, residential tower visuals,
              apartment interiors and clubhouse imagery for buyers exploring the
              proposed development on Bellandur Lake Road in East Bangalore.
            </p>

            <p>
              The gallery helps you understand the scale and lifestyle suggested
              by the project information. It includes township views, interior
              visuals and amenity presentations that can be reviewed before
              requesting a brochure or arranging a site visit.
            </p>

            <p>
              Images are provided for reference and may show proposed layouts,
              finishes, landscaping or views. The final project appearance,
              dimensions and facilities should be verified through the latest
              approved plans and official developer documents.
            </p>

            <GallerySection showHeading={false} />

            <h2 className="text-2xl font-bold text-center">
              Adarsh Willow Bay Virtual Tour
            </h2>
            <div className="mb-6 h-px w-full bg-gray-200" />
            <Image
                          src="/images/virtual-tour.webp"
                          width={1000}
                          height={664}
                          className="w-full lg:w-1/2 m-auto mb-6"
                          alt="Virtual Tour"
                          title="Virtual Tour"
                          loading="lazy"
                        />
            <p>
              A virtual project presentation can help buyers review the proposed
              apartment environment without travelling to the site. You can
              request the latest available walkthrough, project video or
              apartment presentation through the enquiry form.
            </p>

            <h3 className="text-xl font-bold">
              How to Request the Virtual Tour
            </h3>

            <ol className="list-decimal space-y-2 pl-6">
              <li>Submit your name, mobile number and email address.</li>
              <li>Request the latest virtual tour or project walkthrough.</li>
              <li>
                A representative can share available project media and answer
                questions about layouts and configurations.
              </li>
            </ol>

            <h2 className="text-2xl font-bold">
              What You Can Explore in the Gallery
            </h2>

            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Residential Tower Views:</strong> Representative
                visuals of the proposed towers and surrounding environment.
              </li>
              <li>
                <strong>Apartment Interiors:</strong> Living room and interior
                presentations showing the style of proposed homes.
              </li>
              <li>
                <strong>Clubhouse and Pool:</strong> Representative lifestyle
                imagery associated with the planned community amenities.
              </li>
              <li>
                <strong>Project Scale:</strong> Visuals that help explain the
                proposed 19-acre development and its residential setting.
              </li>
              <li>
                <strong>Location Context:</strong> Banner imagery associated
                with the Bellandur Lake Road location in East Bangalore.
              </li>
            </ul>

            <h2 className="text-2xl font-bold">
              Apartment and Interior Visuals
            </h2>

            <p>
              The apartment visuals provide an overview of possible living,
              dining and balcony arrangements. The project information lists 2,
              3, 3.5 and 4 BHK configurations, with apartment sizes ranging from
              approximately 1,150 sq. ft. to 4,000 sq. ft.
            </p>

            <p>
              Furniture, decor, fittings and room dimensions shown in
              representative images may not match the exact unit offered.
              Request the latest floor plan and approved specifications before
              comparing apartment options.
            </p>

            <h2 className="text-2xl font-bold">
              Project Updates and Latest Media
            </h2>

            <p>
              Project visuals can change as plans, designs and construction
              progress. For the latest available brochure, gallery images,
              construction updates or walkthrough link, contact the sales team
              through the enquiry form.
            </p>

            <p>
              A site visit can complement the online gallery by allowing you to
              understand the location, approach roads and surrounding area.
              Confirm the visit time and meeting point before travelling.
            </p>

            <h2 className="text-center text-2xl font-bold">
              Frequently Asked Questions
            </h2>
            <div className="h-px w-full bg-gray-200" />

            {FAQS.map(({ q, a }, index) => (
              <div key={q}>
                <h3 className="text-xl font-bold">
                  {index + 1}. {q}
                </h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BlogSection />
    </>
  );
}

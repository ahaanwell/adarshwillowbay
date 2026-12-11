// Shared SEO constants and builders for page metadata and JSON-LD.
// Project facts live here so every page stays consistent.

export const SITE_URL = "https://www.adarshswillowbay.in";
export const SITE_NAME = "Adarsh Willow Bay";

export const HOME_TITLE =
  "Adarsh Willow Bay | Bellandur Lake Road  |  Price, Reviews & Updated 2027";
export const HOME_DESCRIPTION =
  "Explore Adarsh Willow Bay on Bellandur Lake Road, Bangalore. Discover 2, 3, 3.5 & 4 BHK apartments, prices from ₹2.07 Cr, floor plans, amenities, master plan and project details.";

export const HOME_KEYWORDS = [
  "Adarsh Willow Bay",
  "Adarsh Willow Bay Bellandur",
  "Adarsh Willow Bay Bangalore",
  "Adarsh Willow Bay price",
  "Adarsh Willow Bay floor plans",
  "Adarsh Willow Bay master plan",
  "Adarsh Willow Bay amenities",
  "Adarsh Willow Bay brochure",
  "2 3 3.5 4 BHK apartments Bellandur",
  "Bellandur Lake Road apartments",
];

export const DEFAULT_IMAGE = {
  url: `${SITE_URL}/images/banners/adarshwillowbay.webp`,
  width: 1200,
  height: 720,
  alt: "Adarsh Willow Bay 2, 3, 3.5 & 4 BHK apartments in Bellandur",
};

export const PROJECT = {
  name: SITE_NAME,
  developer: "Adarsh Developers",
  location: "Bellandur Lake Road",
  city: "Bangalore",
  region: "Karnataka",
  country: "IN",
  postalCode: "560037",
  landArea: "19 acres",
  towers: 7,
  blocks: 18,
  units: 1109,
  configurations: ["2 BHK", "3 BHK", "3.5 BHK", "4 BHK"],
  startingPrice: "₹2.07 Cr",
  status: "Pre-Launch",
  possession: "2031 (proposed)",
  reraStatus: "Coming Soon",
};

export const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: PROJECT.location,
  addressLocality: PROJECT.city,
  addressRegion: PROJECT.region,
  addressCountry: PROJECT.country,
  postalCode: PROJECT.postalCode,
};

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROJECT_ID = `${SITE_URL}/#project`;

// Site-wide nodes, rendered once from the root layout
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.webp`,
        width: 1698,
        height: 770,
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
  ],
};

// The project itself, as an ApartmentComplex
export const projectNode = {
  "@type": "ApartmentComplex",
  "@id": PROJECT_ID,
  name: SITE_NAME,
  description: HOME_DESCRIPTION,
  url: `${SITE_URL}/`,
  image: [
    `${SITE_URL}/images/banners/adarshwillowbay.webp`,
    `${SITE_URL}/images/banners/adarsh-willowbay.webp`,
    `${SITE_URL}/images/banners/adarsh-willow-bay.webp`,
  ],
  address: ADDRESS,
  containedInPlace: {
    "@type": "City",
    name: PROJECT.city,
  },
  accommodationFloorPlan: ["2", "3", "3.5", "4"].map((beds) => ({
    "@type": "FloorPlan",
    name: `${beds} BHK Apartment`,
    numberOfBedrooms: Number(beds),
    url: `${SITE_URL}/floor-plans`,
  })),
  additionalProperty: [
    { "@type": "PropertyValue", name: "Developer", value: PROJECT.developer },
    { "@type": "PropertyValue", name: "Land Area", value: PROJECT.landArea },
    { "@type": "PropertyValue", name: "Number of Towers", value: PROJECT.towers },
    { "@type": "PropertyValue", name: "Number of Blocks", value: PROJECT.blocks },
    { "@type": "PropertyValue", name: "Total Homes", value: PROJECT.units },
    { "@type": "PropertyValue", name: "Configurations", value: PROJECT.configurations.join(", ") },
    { "@type": "PropertyValue", name: "Starting Price", value: PROJECT.startingPrice },
    { "@type": "PropertyValue", name: "Project Status", value: PROJECT.status },
    { "@type": "PropertyValue", name: "Possession", value: PROJECT.possession },
    { "@type": "PropertyValue", name: "RERA Status", value: PROJECT.reraStatus },
  ],
};

/** Metadata for an inner page, using the page's own content fields. */
export function pageMetadata({ title, description, path, keywords = [], image }) {
  const url = `${SITE_URL}${path}`;
  const img = image
    ? { ...image, url: `${SITE_URL}${image.url}` }
    : DEFAULT_IMAGE;

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images: [img],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
  };
}

/** JSON-LD for an inner page: WebPage + breadcrumb, linked to the project. */
export function pageSchema({ title, description, path, name, image }) {
  const url = `${SITE_URL}${path}`;
  const imageNode = image
    ? {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: `${SITE_URL}${image.url}`,
        contentUrl: `${SITE_URL}${image.url}`,
        width: image.width,
        height: image.height,
        caption: image.alt,
      }
    : null;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PROJECT_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(imageNode && {
          image: imageNode,
          primaryImageOfPage: imageNode,
        }),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

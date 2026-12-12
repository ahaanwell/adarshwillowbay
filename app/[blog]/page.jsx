import { notFound } from "next/navigation";
import BlogDetailsPage from "./BlogDetailsPage";
import { getBlogBySlug } from "@/lib/blogs";

async function fetchBlogDetails(slug) {
  try {
    return await getBlogBySlug(slug);
  } catch (error) {
    console.error("Failed to load blog details:", error);
    return null;
  }
}
export default async function Page({ params }) {
  const resolvedParams = await params;
  const { blog } = resolvedParams;
  const blogData = await fetchBlogDetails(blog);
  if (!blogData) notFound();
  return <BlogDetailsPage blogData={blogData} />
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { blog } = resolvedParams;

  const blogData = await fetchBlogDetails(blog)
  if (!blogData) return {};

  return {
    alternates: { canonical: `/${blog}` },
    title: blogData?.metaTitle || blogData?.title,
    description: blogData?.metaDescription || "",
    openGraph: {
      title: blogData?.metaTitle || blogData?.title,
      description: blogData?.metaDescription || "",
      images: blogData?.featuredImage
        ? [
            {
              url: blogData?.featuredImage.url,
              width: 1200,
              height: 630,
              alt: blogData?.title,
            },
          ]
        : [],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: blogData?.metaTitle || blogData?.title,
      description: blogData?.metaDescription || "",
      images: blogData?.featuredImage ? [blogData?.featuredImage?.url] : [],
    },
  };
}
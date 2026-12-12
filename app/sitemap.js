import { getBlogs } from "@/lib/blogs";

export default async function sitemap() {
  const baseUrl = "https://www.adarshswillowbay.in";

  let blogs = [];

  try {
    blogs = await getBlogs();
  } catch (error) {
    console.error("Failed to fetch blogs for sitemap:", error);
  }

  const blogUrls = blogs.map((blog) => ({
    url: `${baseUrl}/${blog.slug}`,
    lastModified: new Date(blog.updatedAt || blog.createdAt),
  }));

  const staticPages = [
    "",
    "/price",
    "/floor-plans",
    "/location",
    "/master-plan",
    "/amenities",
    "/gallery",
    "/contact",
    "/privacy-policy",
    "/disclaimer",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...blogUrls];
}
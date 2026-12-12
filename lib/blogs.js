const DEFAULT_BLOG_API =
  "https://m2nblogcmsapi.vercel.app/api/blogs/project/adarsh-willow-bay";
const DEFAULT_BLOG_API_KEY =
  "sk_adarsh_willow_bay_9f21dc49686f1e320d80def6f196ef9dd6bf4986d66aee99";

export const BLOG_API_URL = (
  process.env.NEXT_PUBLIC_API || DEFAULT_BLOG_API
).replace(/\/+$/, "");

const BLOG_API_KEY =
  process.env.BLOG_API_KEY ||
  process.env.NEXT_PUBLIC_API_KEY ||
  DEFAULT_BLOG_API_KEY;

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function fetchBlogJson(url, revalidate) {
  let lastError;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "x-api-key": BLOG_API_KEY },
        next: { revalidate },
      });

      if (!response.ok) {
        const error = new Error(
          `Blog API returned ${response.status} for ${url}`
        );

        if (response.status === 429 || response.status >= 500) {
          lastError = error;
        } else {
          throw error;
        }
      } else {
        return await response.json();
      }
    } catch (error) {
      lastError = error;
    }

    if (attempt < 3) {
      await wait(attempt * 250);
    }
  }

  throw lastError;
}

export async function getBlogs() {
  const data = await fetchBlogJson(BLOG_API_URL, 60);
  return Array.isArray(data?.blogs) ? data.blogs : [];
}

export async function getBlogBySlug(slug) {
  const safeSlug = encodeURIComponent(slug);
  return fetchBlogJson(`${BLOG_API_URL}/slug/${safeSlug}`, 3600);
}

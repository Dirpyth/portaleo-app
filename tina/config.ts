import { defineConfig } from "tinacms";

export default defineConfig({
  branch: process.env.VERCEL_GIT_COMMIT_REF || process.env.CF_PAGES_BRANCH || "main",
  clientId: process.env.f832546e-fe00-4c76-82b2-d56f258fa75b,
  token: process.env.aae9ad5f6898e97bd7e7e210dbe6c41c7a94a75f,
  content: {
    collections: [
      {
        label: "Blog Posts",
        name: "post",
        path: "_blog",
        format: "mdx",
        fields: [
          { name: "title", label: "Titre", type: "string", required: true },
          { name: "seo_title", label: "SEO Title", type: "string" },
          { name: "description", label: "Description", type: "string", ui: { component: "textarea" } },
          { name: "author", label: "Auteur", type: "string" },
          { name: "author_url", label: "URL Auteur", type: "string" },
          { name: "author_image_url", label: "Image Auteur", type: "string" },
          { name: "image", label: "Image", type: "string" },
          { name: "thumb", label: "Vignette", type: "string" },
          { name: "og_image", label: "Image OG", type: "string" },
          { name: "tags", label: "Tags", type: "string", list: true },
          { name: "categories", label: "Catégories", type: "string", list: true },
          { name: "topics", label: "Topics", type: "string", list: true },
          { name: "date", label: "Date", type: "datetime", required: true },
          { name: "toc_depth", label: "Profondeur TOC", type: "number" },
          { name: "related", label: "Articles liés", type: "string", list: true },
          { name: "body", label: "Contenu", type: "rich-text", isBody: true },
        ],
      },
    ],
  },
});

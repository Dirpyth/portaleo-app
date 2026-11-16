// tina/config.ts
import { defineConfig } from "tinacms";
var config_default = defineConfig({
  branch: "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    publicFolder: "public",
    outputFolder: ".next"
  },
  schema: {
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
          { name: "categories", label: "Cat\xE9gories", type: "string", list: true },
          { name: "topics", label: "Topics", type: "string", list: true },
          { name: "date", label: "Date", type: "datetime", required: true },
          { name: "toc_depth", label: "Profondeur TOC", type: "number" },
          { name: "related", label: "Articles li\xE9s", type: "string", list: true },
          { name: "body", label: "Contenu", type: "rich-text", isBody: true }
        ]
      }
    ]
  }
});
export {
  config_default as default
};

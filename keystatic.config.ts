import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: {
    kind: "github",
    repo: "Dirpyth/portaleo-app",
  },
  collections: {
    posts: collection({
      label: "Blog Posts",
      slugField: "title",
      path: "_blog/*",
      format: { contentField: "body" },
      schema: {
        title: fields.slug({ name: { label: "Titre", validation: { isRequired: true } } }),
        seo_title: fields.text({ label: "SEO Title" }),
        description: fields.text({ label: "Description", multiline: true }),
        author: fields.text({ label: "Auteur" }),
        author_url: fields.url({ label: "URL Auteur" }),
        author_image_url: fields.url({ label: "Image Auteur" }),
        image: fields.url({ label: "Image" }),
        thumb: fields.url({ label: "Vignette" }),
        og_image: fields.url({ label: "Image OG" }),
        tags: fields.array(fields.text({ label: "Tag" }), { label: "Tags" }),
        categories: fields.array(fields.text({ label: "Catégorie" }), { label: "Catégories" }),
        topics: fields.array(fields.text({ label: "Topic" }), { label: "Topics" }),
        date: fields.date({ label: "Date", validation: { isRequired: true } }),
        toc_depth: fields.integer({ label: "Profondeur TOC" }),
        related: fields.array(fields.text({ label: "Slug lié" }), { label: "Articles liés" }),
        body: fields.mdx({ label: "Contenu" }),
      },
    }),
  },
});

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const blogDir = path.join(process.cwd(), '_blog');
const outDir = path.join(process.cwd(), 'lib', 'generated');
const outFile = path.join(outDir, 'posts-data.json');
const compiledDir = path.join(outDir, 'blog-posts');
const compiledRegistryFile = path.join(outDir, 'blog-post-components.tsx');

async function generatePostsData() {
  if (!fs.existsSync(blogDir)) {
    throw new Error(`Blog posts directory not found: ${blogDir}`);
  }

  const fileNames = fs.readdirSync(blogDir).filter((fileName) => fileName.endsWith('.mdx')).sort();

  if (fileNames.length === 0) {
    throw new Error(`No .mdx blog posts found in ${blogDir}`);
  }

  // Resolve the MDX compiler through the installed MDX toolchain so all MDX is
  // transformed into ordinary JSX modules during build, never evaluated by a Worker request.
  const loaderPath = require.resolve('@mdx-js/loader');
  const compilerPath = require.resolve('@mdx-js/mdx', { paths: [path.dirname(loaderPath)] });
  const [{ compile }, { default: remarkGfm }, matterModule] = await Promise.all([
    import(pathToFileURL(compilerPath).href),
    import('remark-gfm'),
    import('gray-matter'),
  ]);
  const matter = matterModule.default;

  const posts = [];
  const generatedModules = [];

  fs.mkdirSync(compiledDir, { recursive: true });

  for (const fileName of fileNames) {
    const raw = fs.readFileSync(path.join(blogDir, fileName), 'utf8');
    const slug = fileName.replace(/\.mdx$/, '').split('-').slice(3).join('-');
    const moduleName = `post-${crypto.createHash('sha256').update(fileName).digest('hex').slice(0, 16)}.tsx`;
    const compiled = await compile(matter(raw).content, {
      jsx: true,
      development: false,
      remarkPlugins: [remarkGfm],
    });

    fs.writeFileSync(path.join(compiledDir, moduleName), `// @ts-nocheck\n${String(compiled)}`);
    generatedModules.push({ slug, moduleName });
    posts.push({ fileName, raw });
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(posts));

  const registry = [
    "import type { ComponentType, ElementType } from 'react';",
    '',
    'type CompiledPost = ComponentType<{ components?: Record<string, ElementType> }>;',
    ...generatedModules.map(
      ({ moduleName }, index) => `import Post${index} from './blog-posts/${moduleName.replace(/\.tsx$/, '')}';`
    ),
    '',
    'export const blogPostComponents: Record<string, CompiledPost> = {',
    ...generatedModules.map(({ slug }, index) => `  ${JSON.stringify(slug)}: Post${index},`),
    '};',
    '',
  ].join('\n');

  fs.writeFileSync(compiledRegistryFile, registry);
  console.log(`Generated ${outFile} and compiled ${generatedModules.length} MDX articles for the Worker.`);
}

const { pathToFileURL } = require('url');

generatePostsData().catch((error) => {
  console.error('Failed to generate blog post data:', error);
  process.exitCode = 1;
});

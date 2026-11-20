const fs = require('fs');
const path = require('path');

const blogDir = path.join(process.cwd(), '_blog');
const outDir = path.join(process.cwd(), 'lib', 'generated');
const outFile = path.join(outDir, 'posts-data.json');

function generatePostsData() {
  if (!fs.existsSync(blogDir)) {
    throw new Error(`Blog posts directory not found: ${blogDir}`);
  }

  const fileNames = fs.readdirSync(blogDir).filter((fileName) => fileName.endsWith('.mdx')).sort();

  if (fileNames.length === 0) {
    throw new Error(`No .mdx blog posts found in ${blogDir}`);
  }

  const posts = fileNames.map((fileName) => ({
    fileName,
    raw: fs.readFileSync(path.join(blogDir, fileName), 'utf8'),
  }));

  fs.mkdirSync(outDir, { recursive: true });

  // Replace atomically so an interrupted generation never leaves partial JSON.
  const temporaryFile = `${outFile}.${process.pid}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(posts));
  fs.renameSync(temporaryFile, outFile);

  console.log(`Generated ${outFile} with ${posts.length} blog posts.`);
}

try {
  generatePostsData();
} catch (error) {
  console.error('Failed to generate blog post data:', error);
  process.exitCode = 1;
}

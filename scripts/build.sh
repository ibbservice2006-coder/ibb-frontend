#!/bin/bash
set -e

# ============================================
# IBB Shuttle Service - Build Script
# Build order: SEO static → Vite SPA
# ============================================

echo "🔨 Step 1: Generate static SEO pages (Level 0)"
# Ensure we are in the project root
cd "$(dirname "$0")/.."
# Run SEO build
node seo/build-seo.cjs

echo ""
echo "🔨 Step 2: Vite build (SPA - Level 1+)"
# Use npx to run vite build directly to avoid recursion with npm run build
npx vite build

echo ""
echo "🔍 Validating generated entry assets..."
node --input-type=module <<'NODE'
import fs from "node:fs";

const html = fs.readFileSync("dist/index.html", "utf8");
const refs = [...html.matchAll(/(?:src|href)="(\/assets\/[^\"]+\.(?:js|css))"/g)].map((match) => match[1]);
const missing = refs.filter((ref) => !fs.existsSync(`dist${ref}`));

if (missing.length > 0) {
  console.error("❌ Generated index.html references missing assets:");
  for (const ref of missing) console.error(`  ${ref}`);
  process.exit(1);
}

console.log(`✅ ${refs.length} generated entry assets verified.`);
NODE

echo ""
echo "✅ Build complete!"

import { NextResponse } from 'next/server';
import { getAllDocuments } from '@/lib/mdx';

export const dynamic = 'force-static';
export const revalidate = 3600;

export async function GET() {
  const docs = getAllDocuments();
  // Strip full content to save bandwidth, only send frontmatter, slug, category
  const searchIndex = docs.map(doc => ({
    slug: doc.slug,
    category: doc.category,
    title: doc.frontmatter.title,
    subtitle: doc.frontmatter.subtitle
  }));
  
  return NextResponse.json(searchIndex, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}

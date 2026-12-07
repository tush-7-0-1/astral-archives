import { getCollection } from 'astro:content';

function truncate(str: string, max = 80): string {
  if (str.length <= max) return str;
  return str.slice(0, max - 1).trimEnd() + '…';
}

export async function GET() {
  const searchIndex = [];

  // Characters
  const characters = await getCollection('characters');
  for (const entry of characters) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'character',
        url: `/characters/${slug}/`,
        subtitle: entry.data.title,
      });
    }
  }

  // Aeons - subtitle = Path from frontmatter
  const aeons = await getCollection('aeons');
  for (const entry of aeons) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'aeon',
        url: `/aeons/${slug}/`,
        subtitle: entry.data.path,
      });
    }
  }

  // Worlds - truncate overview to ~80 chars
  const worlds = await getCollection('worlds');
  for (const entry of worlds) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'world',
        url: `/worlds/${slug}/`,
        subtitle: truncate(entry.data.overview),
      });
    }
  }

  // Factions - truncate description to ~80 chars
  const factions = await getCollection('factions');
  for (const entry of factions) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'faction',
        url: `/factions/${slug}/`,
        subtitle: truncate(entry.data.description),
      });
    }
  }

  // Timeline - page exists at src/pages/timeline/[slug].astro
  const timeline = await getCollection('timeline');
  for (const entry of timeline) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.title,
        type: 'timeline',
        url: `/timeline/${slug}/`,
        subtitle: entry.data.era,
      });
    }
  }

  // Media - use exact case-sensitive frontmatter id for anchor link
  const media = await getCollection('media');
  for (const entry of media) {
    if (entry.data.canonStatus === 'confirmed') {
      searchIndex.push({
        title: entry.data.title,
        type: 'media',
        url: `/media/#${entry.data.id}`,
        subtitle: entry.data.creator,
      });
    }
  }

  return new Response(JSON.stringify(searchIndex), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
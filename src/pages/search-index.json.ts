import { getCollection } from 'astro:content';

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

  // Aeons
  const aeons = await getCollection('aeons');
  for (const entry of aeons) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'aeon',
        url: `/aeons/${slug}/`,
        subtitle: entry.data.title,
      });
    }
  }

  // Worlds
  const worlds = await getCollection('worlds');
  for (const entry of worlds) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'world',
        url: `/worlds/${slug}/`,
        subtitle: entry.data.overview,
      });
    }
  }

  // Factions
  const factions = await getCollection('factions');
  for (const entry of factions) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.name,
        type: 'faction',
        url: `/factions/${slug}/`,
        subtitle: entry.data.ideology,
      });
    }
  }

  // Timeline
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

  // Media
  const media = await getCollection('media');
  for (const entry of media) {
    if (entry.data.canonStatus === 'confirmed') {
      const slug = entry.id.split('/').pop();
      searchIndex.push({
        title: entry.data.title,
        type: 'media',
        url: `/media/${slug}/`,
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
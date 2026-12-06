import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const characters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/characters' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    title: z.string(),
    element: z.enum(['Physical', 'Fire', 'Ice', 'Lightning', 'Wind', 'Quantum', 'Imaginary']),
    path: z.enum(['Destruction', 'The Hunt', 'Erudition', 'Harmony', 'Nihility', 'Preservation', 'Abundance', 'Remembrance']),
    faction: z.string(),
    world: z.string(),
    rarity: z.number().min(4).max(5),
    introduction: z.string(),
    image: z.string().optional(),
    canonStatus: z.enum(['confirmed', 'unreleased', 'theory']).default('confirmed'),
    spoilerLevel: z.enum(['None', 'Moderate', 'Heavy']).default('None'),
  })
});

const aeons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/aeons' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    path: z.string(),
    status: z.enum(['Alive', 'Deceased', 'Missing']),
    ideal: z.string(),
    description: z.string(),
    canonStatus: z.enum(['confirmed', 'unreleased', 'theory']).default('confirmed'),
    spoilerLevel: z.enum(['None', 'Moderate', 'Heavy']).default('None'),
  })
});

const worlds = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/worlds' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    faction: z.string(),
    overview: z.string(),
    canonStatus: z.enum(['confirmed', 'unreleased', 'theory']).default('confirmed'),
    spoilerLevel: z.enum(['None', 'Moderate', 'Heavy']).default('None'),
  })
});

const factions = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/factions' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    leader: z.string(),
    description: z.string(),
    ideology: z.string(),
    canonStatus: z.enum(['confirmed', 'unreleased', 'theory']).default('confirmed'),
    spoilerLevel: z.enum(['None', 'Moderate', 'Heavy']).default('None'),
  })
});

const timeline = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/timeline' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    era: z.string(),
    description: z.string(),
    significance: z.string(),
    canonStatus: z.enum(['confirmed', 'unreleased', 'theory']).default('confirmed'),
    spoilerLevel: z.enum(['None', 'Moderate', 'Heavy']).default('None'),
  })
});

const media = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/media' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    category: z.enum(['Music', 'Videos', 'Art', 'Official', 'Comics', 'Stories']),
    type: z.enum(['youtube', 'spotify', 'artstation', 'twitter', 'webtoon', 'official']),
    url: z.string().url(),
    thumbnail: z.string().optional(),
    description: z.string(),
    creator: z.string(),
    date: z.string().optional(),
    duration: z.string().optional(),
    canonStatus: z.enum(['confirmed', 'unreleased', 'theory']).default('confirmed'),
    characters: z.array(z.string()).optional(),
  })
});

const relationships = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/relationships' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    type: z.enum(['relationship-group', 'standalone']),
    nodes: z.array(z.object({
      id: z.string(),
      label: z.string(),
      type: z.enum(['aeon', 'character', 'world', 'faction']),
      image: z.string().optional(),
    })),
    edges: z.array(z.object({
      source: z.string(),
      target: z.string(),
      strength: z.number().min(0).max(1),
      relationship: z.string(),
      description: z.string(),
    })),
    canonical: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
  })
});

export const collections = { characters, aeons, worlds, factions, timeline, media, relationships };

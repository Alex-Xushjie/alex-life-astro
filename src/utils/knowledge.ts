import { getCollection } from 'astro:content';

export const knowledgeTypes = ['Configuration', 'Troubleshooting', 'Design', 'Product Notes'] as const;

export async function getPublicKnowledge() {
  return (await getCollection('knowledge', ({ data }) => data.reviewedForPublication))
    .sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export function knowledgeUrl(id: string) {
  return `/knowledge/${id.split('/').map(encodeURIComponent).join('/')}/`;
}

import type { APIRoute } from 'astro';
import { getFriendFeed, localFriendData } from '../utils/friends';

export const GET: APIRoute = async () =>
  Response.json(await getFriendFeed() ?? localFriendData);

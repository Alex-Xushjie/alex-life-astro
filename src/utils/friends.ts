import { readFileSync } from 'node:fs';
import { friendCircleServer } from '../consts';

interface FriendLink {
  name: string;
  link: string;
  avatar: string;
  intro: string;
}

interface FriendData {
  statistical_data: {
    friends_num: number;
    active_num: number;
    error_num: number;
    article_num: number;
    last_updated_time: string;
  };
  article_data: {
    title: string;
    created: string;
    link: string;
    author: string;
    avatar: string;
  }[];
}

const { friends } = JSON.parse(readFileSync('public/links.json', 'utf8')) as {
  friends: { id_name: string; link_list: FriendLink[] }[];
};

export const friendList = friends.find(({ id_name }) => id_name === 'cf-links')?.link_list ?? [];
export const specialList = friends.find(({ id_name }) => id_name === 'special-links')?.link_list ?? [];

export const localFriendData: FriendData = {
  statistical_data: {
    friends_num: friendList.length,
    active_num: 0,
    error_num: 0,
    article_num: 0,
    last_updated_time: '',
  },
  article_data: [],
};

let feed: Promise<FriendData | null> | undefined;

export function getFriendFeed() {
  return feed ??= loadFriendFeed();
}

async function loadFriendFeed(): Promise<FriendData | null> {
  if (!friendCircleServer) return null;

  try {
    const url = new URL(friendCircleServer.replace(/\/+$/, '') + '/all.json');
    if (url.origin === new URL(import.meta.env.SITE).origin) {
      throw new Error('Configure the upstream friend-circle-lite service.');
    }
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);

    const data = await response.json() as FriendData;
    if (!data?.statistical_data || !Array.isArray(data.article_data)) {
      throw new Error('Invalid friend feed format.');
    }
    return data;
  } catch (error) {
    console.warn('[friends] Could not load the latest posts:', error);
    return null;
  }
}

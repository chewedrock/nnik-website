import { getCollection } from 'astro:content';

// media is cached for a week: bump this when a clip or poster is replaced under the same name
export const MEDIA_V = '10';
const bust = (u) => (u && u.startsWith('/media/') ? `${u}?v=${MEDIA_V}` : u);

// filters on the homepage, in this order (a project's "filter" field picks one)
export const FILTERS = ['installations', 'theatre', 'concerts', 'compositions', 'podcast'];

// latest first; ranges sort by end year, then start year, then the file's "order"
const yr = (y) => String(y).split(/[–-]/).map(Number);
const byYear = (a, b) => {
  const [as, ae = as] = yr(a.year), [bs, be = bs] = yr(b.year);
  return be - ae || bs - as || (a.order ?? 999) - (b.order ?? 999);
};

export async function getProjects() {
  const entries = await getCollection('work');
  return entries
    .map(({ id, data }) => ({ id, performances: [], ...data, video: bust(data.video), poster: bust(data.poster) }))
    .sort(byYear);
}

// split text into plain parts and links: each [phrase, href] links only its first mention (same rule as the popup)
export function linkParts(text, links, used = new Set()) {
  const todo = (links || []).filter(([t]) => !used.has(t.toLowerCase())).map(([t, href]) => ({ t: t.toLowerCase(), href }));
  const out = [];
  let rest = String(text || '');
  while (rest) {
    let hit = null, at = Infinity;
    for (const l of todo) { const i = rest.toLowerCase().indexOf(l.t); if (i >= 0 && i < at) { at = i; hit = l; } }
    if (!hit) { out.push({ text: rest }); break; }
    todo.splice(todo.indexOf(hit), 1);
    used.add(hit.t);
    out.push({ text: rest.slice(0, at) });
    out.push({ text: rest.slice(at, at + hit.t.length), href: hit.href });
    rest = rest.slice(at + hit.t.length);
  }
  return out;
}

// the player address for a project (bandcamp > spotify > soundcloud), same as the popup
export function playerFor(p) {
  const bc = p.bandcampAlbum ? encodeURIComponent(p.bandcampAlbum) : null;
  const isAlbum = !!(p.tracks && p.tracks.length);
  const eps = isAlbum ? p.tracks : p.episodes || [];
  const kind = isAlbum ? 'track' : 'episode';
  const embed = bc
    ? (k, id) => `https://bandcamp.com/EmbeddedPlayer/album=${bc}/size=large/bgcol=333333/linkcol=7dff9b/tracklist=false/artwork=small/track=${encodeURIComponent(id)}/transparent=true/`
    : (k, id) => `https://open.spotify.com/embed/${k}/${encodeURIComponent(id)}?theme=0`;
  if (p.spotifyShow || eps.length) {
    return { kind: bc ? 'bc' : 'sp', src: eps.length ? embed(kind, eps[0].id) : embed('show', p.spotifyShow), list: eps.map((e) => ({ title: e.title, src: embed(kind, e.id) })), isAlbum };
  }
  if (p.soundcloud) {
    return { kind: 'sc', src: `https://w.soundcloud.com/player/?url=${encodeURIComponent('https://api.soundcloud.com/tracks/' + p.soundcloud)}&color=%237dff9b&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`, list: [] };
  }
  return null;
}

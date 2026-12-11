// the site's own address and who it's about, for canonical links, sitemap and structured data
export const SITE = 'https://nikhilnagaraj.in';

// profiles elsewhere that are Nik (shown on the contact page, and told to search engines as "sameAs")
export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/chewed.rock/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nikhil-nagaraj-56585024a/' },
  { name: 'SoundCloud', href: 'https://soundcloud.com/nikhilnagaraj' },
  { name: 'Bandcamp', href: 'https://nikhilnagaraj.bandcamp.com/' },
].filter((s) => s.href);

export const PERSON = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Nikhil Nagaraj',
  // other ways people write or search the name (helps a plain "nikhil nagaraj" search tie back to this site)
  alternateName: ['Nik', 'nikhil nagaraj', 'nnik', 'chewed.rock'],
  givenName: 'Nikhil',
  familyName: 'Nagaraj',
  url: `${SITE}/`,
  image: `${SITE}/media/about/nikhil-nagaraj.webp`,
  jobTitle: 'Sound designer',
  // hidden data only (Nik keeps the location off the visible site); tells Nik apart from namesakes
  homeLocation: { '@type': 'Place', name: 'Bangalore', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
  description: 'Sound designer and artist working in spatial audio and immersive experiences.',
  knowsAbout: ['spatial audio', 'sound design', '3D audio', 'immersive audio', 'composition', 'field recording', 'live sound'],
  sameAs: SOCIALS.map((s) => s.href),
};

// the homepage and bio are both pages about Nik (Google's "ProfilePage" type)
export const profilePage = (path) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE}${path}`,
  mainEntity: PERSON,
});

export const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  // Google shows this as the site name above results; proper case reads better there
  name: 'Nikhil Nagaraj',
  alternateName: ['nikhil nagaraj', 'nikhilnagaraj.in', 'nnik.in'],
  publisher: { '@id': `${SITE}/#person` },
};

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
  alternateName: 'nnik',
  url: `${SITE}/`,
  image: `${SITE}/media/about/nikhil-nagaraj.webp`,
  jobTitle: 'Sound designer',
  description: 'Sound designer and artist working in spatial audio and immersive experiences.',
  knowsAbout: ['spatial audio', 'sound design', '3D audio', 'immersive audio', 'composition', 'field recording', 'live sound'],
  sameAs: SOCIALS.map((s) => s.href),
};

export const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'nikhil nagaraj',
  alternateName: ['Nikhil Nagaraj', 'nikhilnagaraj.in', 'nnik.in'],
  publisher: { '@id': `${SITE}/#person` },
};

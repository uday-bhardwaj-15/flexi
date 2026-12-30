export const images = {
  roundtable: 'https://images.pexels.com/photos/8349432/pexels-photo-8349432.jpeg',
  meeting: 'https://images.pexels.com/photos/6950093/pexels-photo-6950093.jpeg',
  conference: 'https://images.pexels.com/photos/6703915/pexels-photo-6703915.jpeg',
  man: 'https://images.pexels.com/photos/17582358/pexels-photo-17582358.jpeg',
  woman: 'https://images.pexels.com/photos/4428045/pexels-photo-4428045.jpeg',
};

export const leaders = [
  { slug: 'alex-morgan', name: 'Alex Morgan', role: 'Chief Information Officer', company: 'Example Company', image: images.man, alt: 'Placeholder portrait of a business leader', bio: 'Alex is a technology leader focused on bringing people, ideas and technology together to create meaningful change.' },
  { slug: 'jordan-lee', name: 'Jordan Lee', role: 'Chief Technology Officer', company: 'Example Organisation', image: images.woman, alt: 'Placeholder portrait of a business leader', bio: 'Jordan works at the intersection of technology, strategy and organisational transformation.' },
  { slug: 'taylor-chen', name: 'Taylor Chen', role: 'Chief Information Security Officer', company: 'Example Company', image: images.man, alt: 'Placeholder portrait of a business leader', bio: 'Taylor is a security leader interested in building resilient organisations and sharing practical perspectives.' },
];

export const perspectives = [
  { slug: 'leading-through-change', title: 'Leading through change, together', topic: 'Leadership', format: 'Perspective', date: '12 June 2025', leader: 'Alex Morgan', role: 'Chief Information Officer', company: 'Example Company', image: images.meeting, alt: 'Business leaders sharing ideas around a table', excerpt: 'Why meaningful conversations are more important than ever in a changing world.' },
  { slug: 'future-of-trust', title: 'Building trust in a digital-first world', topic: 'Cybersecurity', format: 'Interview', date: '28 May 2025', leader: 'Taylor Chen', role: 'Chief Information Security Officer', company: 'Example Company', image: images.conference, alt: 'Speaker addressing a business conference', excerpt: 'A conversation about resilience, responsibility and the human side of security.' },
  { slug: 'making-space-for-innovation', title: 'Making space for innovation', topic: 'Innovation', format: 'Article', date: '14 May 2025', leader: 'Jordan Lee', role: 'Chief Technology Officer', company: 'Example Organisation', image: images.roundtable, alt: 'Professionals in a lively group discussion', excerpt: 'The ideas and connections that help leaders turn possibilities into progress.' },
];

export const videos = [
  { slug: 'conversations-that-matter', title: 'Conversations that move us forward', format: 'Walk & Talk', topic: 'Leadership', guest: 'Alex Morgan', image: images.roundtable, alt: 'Business professionals in conversation', description: 'A thoughtful conversation about leadership, connection and navigating change.' },
  { slug: 'building-a-culture-of-trust', title: 'Building a culture of trust', format: 'Interview', topic: 'Cybersecurity', guest: 'Taylor Chen', image: images.meeting, alt: 'Business leaders discussing strategy', description: 'Exploring how leaders can bring people together around a shared approach to trust.' },
];

export const events = [
  { slug: 'leadership-roundtable', title: 'The leadership roundtable', topic: 'Leadership', date: '18 September 2025', location: 'London, UK', image: images.roundtable, alt: 'Leaders gathered for a roundtable conversation', description: 'An intimate gathering for leaders to exchange perspectives, explore shared challenges and make meaningful connections.' },
  { slug: 'technology-and-trust', title: 'Technology, trust and what comes next', topic: 'Technology', date: '22 October 2025', location: 'London, UK', image: images.conference, alt: 'A speaker presenting to a conference audience', description: 'A conversation bringing together technology and business leaders to explore the opportunities ahead.' },
];

export const pageMeta: Record<string, { title: string; description: string }> = {
  about: { title: 'About', description: 'Discover the purpose and people behind Flexi Roundtables.' },
  perspectives: { title: 'Leader Perspectives', description: 'Ideas, insights and perspectives from our community of leaders.' },
  leaders: { title: 'Our Leaders', description: 'Meet the people behind the conversations.' },
  videos: { title: 'Videos & Conversations', description: 'Watch thoughtful conversations with technology and business leaders.' },
  events: { title: 'Events', description: 'Explore conversations and gatherings from Flexi Roundtables.' },
  impact: { title: 'Community Value & Impact', description: 'The value of meaningful connections and shared perspectives.' },
  contact: { title: 'Get Involved', description: 'Connect with the Flexi Roundtables community.' },
  privacy: { title: 'Privacy Policy', description: 'Information about privacy on the Flexi Roundtables website.' },
};

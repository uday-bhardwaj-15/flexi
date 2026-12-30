import { useParams } from 'react-router';
import { Detail } from '@/components/FlexiSite';
import { events, leaders, perspectives, videos } from '@/lib/content';

export function meta({ params }: { params: { page?: string; slug?: string } }) {
  const items = params.page === 'perspectives' ? perspectives : params.page === 'leaders' ? leaders : params.page === 'videos' ? videos : params.page === 'events' ? events : [];
  const item = items.find(x => x.slug === params.slug);
  const title = item ? ('title' in item ? item.title : item.name) : 'Page not found';
  const description = item ? ('excerpt' in item ? item.excerpt : 'description' in item ? item.description : item.bio) : 'Explore Flexi Roundtables.';
  return [{ title: `${title} | Flexi Roundtables` }, { name: 'description', content: description }];
}
export default function DetailPage() { const { page = '', slug = '' } = useParams(); return <Detail page={page} slug={slug}/>; }

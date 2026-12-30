import { useParams } from 'react-router';
import { Page } from '@/components/FlexiSite';
import { pageMeta } from '@/lib/content';

export function meta({ params }: { params: { page?: string } }) {
  const item = pageMeta[params.page || ''];
  return [{ title: `${item?.title || 'Page not found'} | Flexi Roundtables` }, { name: 'description', content: item?.description || 'Explore Flexi Roundtables.' }];
}
export default function CommunityPage() { const { page = '' } = useParams(); return <Page page={page}/>; }

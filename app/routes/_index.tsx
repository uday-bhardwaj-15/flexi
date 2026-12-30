import { Home } from '@/components/FlexiSite';

export function meta() {
  return [{ title: 'Flexi Roundtables | Good conversations. Great possibilities.' }, { name: 'description', content: 'An invite-only community bringing technology and business leaders together for meaningful conversations.' }];
}
export default function HomeRoute() { return <Home/>; }

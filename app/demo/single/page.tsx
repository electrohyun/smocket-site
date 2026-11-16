import type { Metadata } from 'next';
import DemoBrand from '../components/DemoBrand';
import Stage from '../components/Stage';

export const metadata: Metadata = {
  title: 'Single tab drawing game',
  description: 'Draw with scripted players or guess from a recorded drawing. Smocket routes events between three clients in one browser tab.',
  alternates: { canonical: '/demo/single' },
  openGraph: {
    url: '/demo/single',
    title: 'Single tab drawing game',
    description: 'Draw with scripted players or guess from a recorded drawing. Smocket routes events between three clients in one browser tab.',
  },
};

export default async function SingleTabDemoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initial = params.view === 'observer' ? 'observer' : 'drawer';
  const replay = 'replay' in params;
  const initialDelay = Number(params.delay) || 0;

  return (
    <>
      <DemoBrand />
      <Stage initial={initial} replay={replay} initialDelay={initialDelay} />
    </>
  );
}

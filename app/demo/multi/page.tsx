import type { Metadata } from 'next';
import DemoBrand from '../components/DemoBrand';
import MultiTabView from '../components/MultiTabView';
import type { MultiSeat } from '../lib/multi-events';
import { randomUUID } from 'node:crypto';

export const metadata: Metadata = {
  title: 'Multi tab drawing game',
  description: 'Open three tabs in the same browser to draw and guess together. Smocket runs the game in a shared browser worker without a Socket.IO backend.',
  alternates: { canonical: '/demo/multi' },
  openGraph: {
    url: '/demo/multi',
    title: 'Multi tab drawing game',
    description: 'Open three tabs in the same browser to draw and guess together. Smocket runs the game in a shared browser worker without a Socket.IO backend.',
  },
};

const SESSION_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function readSeat(value: string | undefined): MultiSeat {
  return value === '2' ? 2 : value === '3' ? 3 : 1;
}

export default async function MultiTabDemoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const sessionParam = first(params.session);
  const requestedSession = sessionParam && SESSION_PATTERN.test(sessionParam) ? sessionParam : null;
  const seatParam = first(params.seat);
  const seat = readSeat(seatParam);
  const recording = first(params.recording) === '1';
  const session = requestedSession ?? `${recording ? 'recording' : 'demo'}-${randomUUID().replaceAll('-', '').slice(0, 12)}`;
  const updateSessionUrl = !requestedSession || seatParam !== String(seat);

  return (
    <>
      <DemoBrand />
      <MultiTabView session={session} updateSessionUrl={updateSessionUrl} seat={seat} recording={recording} />
    </>
  );
}

import { dependencies } from '../package.json';

export const REPO_URL = 'https://github.com/electrohyun/smocket';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://smocket-site.vercel.app';

export const SMOCKET_VERSION = dependencies.smocket;

export const hero = {
  id: 'hero',
  wordmark: 'smocket',
  mascot: {
    src: '/cat.webp',
    alt: 'smocket mascot: a cool cat wearing sunglasses',
  },
  h1: 'Mock Socket.IO without a server.',
  h1Accent: 'without a server.',
  sub: 'smocket runs Socket.IO rooms, broadcasts, and acknowledgements in memory. Supported behaviour is checked against the real library.',
  tagline: 'Sweet setup, rocket speed.',
  chips: [`v${SMOCKET_VERSION}`, 'Compared in CI', 'Browser tested'],
  ctas: [
    { label: 'Read the docs', href: `${REPO_URL}#readme`, primary: true },
    { label: 'View on GitHub', href: REPO_URL, primary: false },
  ],
  visual: {
    rocket: { src: '/rocket.webp', alt: 'a s’more rocket blasting off' },
    caption:
      'Packed like a s’more, aimed like a rocket. Each message reaches exactly the sockets it was addressed to, and no others.',
  },
} as const;

export const trace = {
  id: 'trace',
  title: 'See who received what.',
  desc: 'Rooms, exclusions, and targeted emits follow the supported delivery semantics verified against Socket.IO. Here is the delivery record.',
  sockets: [
    { label: 'A' },
    { label: 'B' },
    { label: 'C' },
  ],
  blocks: [
    {
      call: "socket_A.to('room-1').emit('stroke', { … })",
      reached: ['B', 'C'],
      excluded: ['A'],
    },
    {
      call: "io.to(sid_A).emit('word', 'giraffe')",
      reached: ['A'],
      excluded: [],
    },
    {
      call: "io.to('room-1').emit('chat', { … })",
      reached: ['A', 'B', 'C'],
      excluded: [],
    },
  ],
} as const;

export const pain = {
  id: 'pain',
  title: 'Use your Socket.IO handlers without starting a network server.',
  before: {
    label: 'Node.js Socket.IO mock server',
    status: 'HTTP server, listening port, and cleanup.',
    code: `import { once } from 'node:events';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { Server } from 'socket.io';
import { io as connect } from 'socket.io-client';

const httpServer = createServer();
const io = new Server(httpServer);
registerApplication(io);

httpServer.listen(0, '127.0.0.1');
await once(httpServer, 'listening');

const { port } = httpServer.address() as AddressInfo;
const url = \`http://127.0.0.1:\${port}\`;
const a = connect(url);
const b = connect(url);
const c = connect(url);

// Then disconnect every client, close Socket.IO,
// and close the HTTP server after the test.`,
    todo: null,
  },
  after: {
    label: 'smocket',
    status: 'The same handlers, no listening server.',
    code: `import { Server } from 'smocket';
import { connect } from 'smocket-client';

const url = 'http://localhost:3000';
const io = new Server(url);
registerApplication(io);

const a = connect(url);
const b = connect(url);
const c = connect(url);`,
  },
  caption: 'registerApplication(io) stays the same.',
} as const;

export const features = {
  id: 'features',
  title: 'Built around Socket.IO behavior.',
  cards: [
    {
      title: 'Delivery fidelity',
      body: 'Room membership and socket ids determine who receives an event. Room unions and exclusions select each recipient once.',
    },
    {
      title: 'Checked against the real thing',
      body: 'The same conformance cases run against Socket.IO and smocket. Browser, SharedWorker, and package checks cover behaviour specific to smocket.',
    },
    {
      title: 'No server, no ports',
      body: 'The mock runs without a network server or a listening port. Use it in tests, in a browser page, or in a SharedWorker shared by browser tabs.',
    },
    {
      title: 'Honest about its limits',
      body: 'Supported behaviour, deliberate differences, and transport features outside its scope are documented.',
    },
  ],
} as const;

export const demo = {
  id: 'demo',
  title: 'Three players, no backend server.',
  /* The delivery record is the section above this one's argument; saying it twice
     would make the demo a second Trace. What this section has that Trace does not
     is the other two people — so the copy is about them. */
  desc: 'Draw and guess in one tab with scripted players, or play across browser tabs. Smocket routes the events in your browser without a Socket.IO backend.',
  href: '/demo',
  cta: 'Take the pen',
  preview: {
    /* The drawing is a recording and the frame says so. The routing is not — it
       runs again on every visit — so the sentence is about the round, not about
       what the reader is watching happen to it.

       No claim about speed: it plays at the speed it was drawn, so there is
       nothing to declare, and a reader who has asked for reduced motion is shown
       the finished round with no replay in it at all. */
    note: 'A recorded round, replayed.',
    replay: 'Play again',
    /* The frame is a single image to a screen reader, so this has to carry what
       the drawing and the guesses together say. */
    alt: 'A recorded round of the drawing game: a giraffe appears stroke by stroke while two players guess a horse, then a deer, until the spots land and the second player answers giraffe.',
  },
} as const;

export const quickstart = {
  id: 'quickstart',
  title: 'Switch in three steps.',
  steps: [
    {
      n: 1,
      title: 'Install',
      code: 'npm install -D smocket smocket-client',
      isTodo: false,
    },
    {
      n: 2,
      title: 'Alias the client',
      code: `// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { 'socket.io-client': 'smocket-client' },
  },
});`,
      isTodo: false,
    },
    {
      n: 3,
      title: 'Run your app code',
      code: `import { expect, it } from 'vitest';
import { Server, type ServerSocketContract } from 'smocket';
import { joinChat } from '../src/chat';

it('delivers a room message to the other member', async () => {
  const url = 'http://localhost:3000';
  const io = new Server(url);

  io.on('connection', (socket: ServerSocketContract) => {
    socket.on('join', async (room: string, ack: () => void) => {
      await socket.join(room);
      ack();
      socket.on('message', (text: string) => {
        socket.to(room).emit('message', text);
      });
    });
  });

  try {
    // joinChat still imports io from socket.io-client.
    const a = joinChat(url, 'alice', 'general');
    const b = joinChat(url, 'bob', 'general');
    await Promise.all([a.ready, b.ready]);

    const heard = new Promise((resolve) => b.onMessage(resolve));
    a.send('hello');

    await expect(heard).resolves.toBe('hello');
  } finally {
    await io.close();
  }
});`,
      isTodo: false,
    },
  ],
} as const;

export const scope = {
  id: 'scope',
  doTitle: 'What smocket does',
  does: [
    'Rooms and namespaces',
    'Broadcast, with and without exclusions',
    'Targeted emits by socket id',
    'Acknowledgements, including timeouts',
    'Middleware, handshake, and data stored on each socket',
    'Disconnect cleanup',
  ],
  cannotTitle: 'What smocket does not reproduce',
  cannot: [
    'Automatic reconnection after network failures',
    'Fallback between WebSocket and HTTP long polling',
    'Network heartbeat and connection health checks',
    'Scaling across servers with adapters such as Redis',
    'Binary protocol encoding and network framing',
  ],
} as const;

type FooterLink = { label: string; href: string | null; todo: string | null };

export const footer = {
  id: 'footer',
  tagline: 'Sweet setup, rocket speed.',
  links: [
    { label: 'Docs', href: '/docs', todo: null },
    { label: 'GitHub', href: REPO_URL, todo: null },
    { label: 'npm', href: 'https://www.npmjs.com/package/smocket', todo: null },
    { label: 'MIT', href: `${REPO_URL}/blob/main/LICENSE`, todo: null },
  ] as FooterLink[],
  builtBy: 'Built by electrohyun.',
} as const;

/**
 * Every word on the homepage lives in this file. Nothing here needs a developer.
 *
 *  POEMS    what is painted on the backs of the gates, straight from /writing
 *  WORLDS   the five looks, and the photos that hang along each walk
 *  LOCK     the question pinned to the first door
 *  STORY    the life walk: what is said, in order, in Aaryan's own words
 *
 * The same rule as the rest of the site applies: nobody else is named.
 */

export const POEMS: Record<string, string[]> = {
  plasticity: [
    "i can't change my face.",
    "i can't change my race.",
    "i can't even change",
    'the crack in my phone case.',
    'so:',
    'my reaction.',
    'my interaction.',
    'my sense of action.',
    'plasticity.',
    "the material doesn't break.",
    'it takes a new shape',
    'and keeps the load.',
  ],
  'faith is': [
    'faith is the car starting.',
    'faith is your eyes opening.',
    'faith is the floor.',
    'faith is gravity,',
    'and not checking.',
    'faith is the stranger',
    'who built the thing,',
    'the stranger who packed it,',
    'the stranger who carried it',
    'across an ocean, in the dark,',
    'while you slept.',
    'faith is.',
    'not just in prayer.',
  ],
  'am i full?': ['more.', 'more.', 'more.', 'am i full?', 'not completely.', 'but fuller', 'than i have ever been.'],
  'pollo camero': ['got chicken,', 'that pollo camero', '(this is the entire song.', "i'm not sorry.)"],
  'like a period': [
    'she doesnt ask where i went.',
    'she just puts her head',
    'on my foot.',
    'like a period.',
    'like shes ending',
    'the sentence',
    'of my day.',
  ],
  bookmark: ['some books dont get', 'a final chapter,', 'just a bookmark', 'of where you left it'],
  'jack of all trades': ['jack of all trades,', 'master of none', '(everyone stops there.)'],
  trying: [
    'trying,',
    'its not a chain, not a lock,',
    'not even a weight.',
    'its opening my hand,',
    'even when they shake',
  ],
  'arrived?': [
    'arrived?',
    'not yet.',
    'thinking',
    'helping',
    'existing',
    'changing',
    'holding',
    'anchoring',
    'navigating',
    'growing',
    'enduring',
    'still becoming.',
  ],
  'we talked': ['we talked like we already know'],
  'a bot?': ['a bot? maybe.', 'but really hot.'],
};

export type WorldKey = 'build' | 'photo' | 'poem' | 'music' | 'crab';

/** One photo: file in public/walk, title, a line about it, and maybe one thing to press. */
export type Shot = { pic: string; title: string; text?: string; act?: string; href?: string };
export type Stop = { back: string; shots: Shot[]; last?: boolean };
export type World = {
  /** Backdrop behind the sentence. "-tall" is added on phones when `tall` is set. */
  bg: string;
  tall?: boolean;
  /** Shown for the moment before the backdrop has loaded. */
  tone: string;
  /** Set when the wide backdrop has its own name. */
  wide?: string;
  inset?: boolean;
  /** How much the backdrop moves, like something floating. */
  idle: number;
  skin: 'gate' | 'sea' | 'red' | 'blue';
  poems: string[];
  stops: Stop[];
};

const HI: Stop = {
  last: true,
  back: 'you will not believe what happened today.',
  shots: [{ pic: 'colonel', title: 'Say hi', text: 'aaryanpanchal@icloud.com' }],
};

export const WORLDS: Record<WorldKey, World> = {
  build: {
    bg: 'blue',
    tone: '#24487f',
    tall: true,
    idle: 0.35,
    skin: 'blue',
    poems: ['plasticity', 'jack of all trades'],
    stops: [
      {
        back: 'arrived? not yet.',
        shots: [
          { pic: 'watch', title: 'Orbit', text: 'A day planner you read like a wristwatch, on Mac and iPhone.' },
          { pic: 'faces', title: 'Ten faces', text: 'From an open skeleton to a plain digital.' },
        ],
      },
      {
        back: 'faith is gravity, and not checking.',
        shots: [
          {
            pic: 'stow',
            title: 'Stow',
            text: 'A shelf for files at the edge of your Mac. Drag things in, drag them out later.',
          },
        ],
      },
      {
        back: 'it takes a new shape and keeps the load.',
        shots: [
          {
            pic: 'injector',
            title: 'EpiSafe',
            text: 'Not an app. An epinephrine injector thin enough for a phone case.',
            act: 'Read the case study',
            href: '/work/episafe/',
          },
          { pic: 'tempura', title: 'Why', text: "For people who can't risk the shrimp." },
        ],
      },
      HI,
    ],
  },
  photo: {
    bg: 'lanterns',
    tone: '#120908',
    inset: true,
    idle: 0,
    skin: 'gate',
    poems: ['faith is'],
    stops: [
      {
        back: 'found, not introduced',
        shots: [
          { pic: 'lanterns', title: 'Kyoto after dark', text: 'Swipe for the rest of the night.' },
          { pic: 'garage', title: 'Rock Stock', text: 'A pub, a beauty salon and a bike shop, says the sign.' },
          { pic: 'king', title: 'Pachinko King', text: 'Every light in the building is on.' },
          { pic: 'tempura', title: 'Fresh fried, please OK', text: "The sign's words, not mine." },
          { pic: 'yakitori', title: 'Nishiki market', text: 'Skewers with a number one, two and three.' },
          { pic: 'uni', title: 'Sea urchin', text: '2,000 yen.' },
        ],
      },
      {
        back: 'still becoming.',
        shots: [
          {
            pic: 'tunnel',
            title: 'Fushimi Inari',
            text: 'The writing is on the backs. You only read it on the way out.',
          },
          { pic: 'temple', title: 'Kiyomizu-dera' },
          { pic: 'fox', title: 'The fox' },
          { pic: 'maple', title: 'Maple and gold' },
          { pic: 'elephant', title: 'The elephant', text: 'Look up more often.' },
          { pic: 'torii', title: 'The big one' },
        ],
      },
      {
        back: "love is like a fart, you shouldn't hold it in",
        shots: [
          { pic: 'rose', title: 'Flowers', text: 'From a flower shop in Japan.' },
          { pic: 'mum', title: 'Chrysanthemum' },
          { pic: 'roses', title: 'Four roses' },
          { pic: 'white', title: 'White roses' },
        ],
      },
      {
        back: 'jack of all trades',
        shots: [
          { pic: 'drone', title: 'From above', text: 'New England in autumn.', act: 'Book a shoot', href: '/book/' },
          { pic: 'woods', title: 'One tower' },
          { pic: 'gameday', title: 'Game day', text: 'At WPI.' },
        ],
      },
      HI,
    ],
  },
  poem: {
    bg: 'red',
    tone: '#c93a1b',
    wide: 'red-wide',
    tall: true,
    idle: 0.15,
    skin: 'red',
    poems: ['bookmark', 'arrived?', 'jack of all trades', 'like a period', 'trying', 'a bot?'],
    stops: [
      {
        back: 'still becoming.',
        shots: [
          { pic: 'rose', title: 'love is like a fart', text: "you shouldn't hold it in. (i stand by this)" },
          { pic: 'roses', title: 'am i full?', text: 'not completely. but fuller than i have ever been.' },
          {
            pic: 'mum',
            title: 'plasticity',
            text: "the material doesn't break. it takes a new shape and keeps the load.",
          },
          {
            pic: 'white',
            title: 'bookmark',
            text: 'some books dont get a final chapter, just a bookmark of where you left it',
          },
        ],
      },
      {
        back: 'a bot? maybe. but really hot.',
        shots: [
          {
            pic: 'tunnel',
            title: 'the rest',
            text: 'Every poem, song and half-thought, left the way it was written.',
            act: 'Read them all',
            href: '/writing/',
          },
        ],
      },
      HI,
    ],
  },
  music: {
    bg: 'night',
    tone: '#1c3049',
    tall: true,
    idle: 0.6,
    skin: 'sea',
    poems: ['pollo camero', 'we talked'],
    stops: [
      {
        back: 'more. more. more.',
        shots: [
          {
            pic: 'king',
            title: 'Dial Tone',
            text: 'A late-night song, made in one afternoon.',
            act: 'Play the chorus',
          },
        ],
      },
      {
        back: 'we talked like we already know',
        shots: [
          {
            pic: 'yakitori',
            title: 'pollo camero',
            text: "got chicken, that pollo camero. (this is the entire song. i'm not sorry.)",
          },
        ],
      },
      HI,
    ],
  },
  crab: {
    bg: 'day',
    tone: '#efe5cd',
    tall: true,
    idle: 0.6,
    skin: 'sea',
    poems: ['am i full?', 'a bot?'],
    stops: [
      {
        back: 'am i full?',
        shots: [
          {
            pic: 'held',
            title: 'The yellow tag',
            text: "It says where the crab came from. I spent a term in Japan asking what that's worth.",
          },
          { pic: 'crab', title: 'Two of them' },
          { pic: 'bench', title: 'Behind the counter', text: 'Crabs, honey and a very good knife.' },
        ],
      },
      {
        back: 'not completely.',
        shots: [
          {
            pic: 'red',
            title: 'The same crab, in ink',
            text: "Fukui's certified seafood, by a team of five.",
            act: 'See the project',
            href: '/fukui/',
          },
        ],
      },
      {
        back: 'but really hot.',
        shots: [
          {
            pic: 'game',
            title: 'Yellow Tag After Dark',
            text: 'A small mystery game set in a harbor where everyone is a crab.',
          },
        ],
      },
      HI,
    ],
  },
};

/** The phrases in the sentence, in order. */
export const MENU: [WorldKey, string][] = [
  ['build', 'build apps'],
  ['photo', 'take photos'],
  ['poem', 'write poems'],
  ['music', 'make music'],
  ['crab', 'on crabs'],
];

/**
 * The first door is shut. Pinned to it is a line from a poem with one word
 * missing, a different line for each look, and the whole line is always painted
 * on the back of a gate below the sentence. Capitals and punctuation don't
 * matter. A wrong guess earns a hint, and the third one gives it away.
 */
export const LOCK: Record<
  WorldKey,
  {
    /** The line in POEMS that has the word in it, so a hint can walk you to that gate. */
    line: string;
    before: string;
    after: string;
    /** Every answer that opens the door. The first one is the word itself. */
    fits: string[];
  }
> = {
  build: { line: 'it takes a new shape', before: 'it takes a new', after: 'and keeps the load.', fits: ['shape', 'form'] },
  photo: { line: 'faith is the car starting.', before: 'faith is the car', after: '', fits: ['starting', 'starts', 'start'] },
  poem: { line: 'on my foot.', before: 'she just puts her head on my', after: 'like a period.', fits: ['foot', 'feet'] },
  music: { line: 'got chicken,', before: 'got', after: 'that pollo camero', fits: ['chicken', 'pollo'] },
  crab: { line: 'am i full?', before: 'more. more. more. am i', after: '', fits: ['full'] },
};

/* ────────────────────────────────────────────────────────────────
   The life walk
   ──────────────────────────────────────────────────────────────── */

/**
 * One thing said during a memory. `from` and `to` count screens of scrolling
 * from the start of that memory.
 *   ink   'dark' on daylight, 'light' at night
 *   low   sits under the picture instead of above it
 *   big   for the few lines that get the whole screen
 *   pen   writes itself onto the page
 *   note  a smaller line underneath
 */
export type Say = {
  from: number;
  to: number;
  text: string;
  ink?: 'dark' | 'light';
  low?: boolean;
  big?: boolean;
  pen?: boolean;
  note?: string;
};

/** Something hung from a gate. `at` is how far along the run it hangs, 0 to 1. */
export type Hung = { at: number; title?: string; slip?: string };

/** The gates between two memories, and what is painted on them. */
export type Run = { len: number; label?: string; posts?: string[]; hang?: Hung[]; night: number; say?: Say[] };

export type Memory = {
  id: string;
  len: number;
  night: number;
  say: Say[];
  /** Gates that follow. Leave out to fade straight into the next memory. */ then?: Run;
};

export const STORY: Memory[] = [
  {
    id: 'door',
    len: 2.8,
    night: 1,
    say: [
      { from: -0.2, to: 0.6, text: 'I was born around three o’clock in Leominster, Massachusetts.' },
      {
        from: 0.7,
        to: 1.6,
        text: 'My first home was somewhere in the middle of Building C. Ask me for the number and I’ve got nothing.',
      },
      { from: 2.45, to: 3.15, text: 'When I was about five months old, I went to India with my dadi.', ink: 'dark' },
    ],
  },
  {
    id: 'slide',
    len: 3.7,
    night: 0,
    say: [
      {
        from: 0.45,
        to: 1.3,
        text: 'I was sitting way up on a bouncy house at our farmhouse in Sughad, near Ahmedabad.',
        ink: 'dark',
      },
      { from: 1.5, to: 2.2, text: 'wow, this many people love me?', ink: 'dark', big: true },
      {
        from: 2.35,
        to: 3.1,
        text: 'Did they all love me? I have no idea. That’s just how it felt from up there.',
        ink: 'dark',
      },
    ],
    then: {
      len: 1.3,
      night: 0.15,
      label: 'India',
      posts: ['four or five years', 'a little school', 'I barely remember'],
      hang: [{ at: 1, title: 'Another family' }],
    },
  },
  {
    id: 'hair',
    len: 2.8,
    night: 0.1,
    say: [
      { from: 0.05, to: 0.8, text: 'I remember my Babri, though. My ceremonial haircut.', ink: 'dark', low: true },
      { from: 0.95, to: 1.65, text: 'Everybody seemed amazed I wasn’t crying.', ink: 'dark', low: true },
      {
        from: 1.85,
        to: 2.75,
        text: 'Imagine being little enough that meeting your own mother feels like discovering you have another family.',
        ink: 'dark',
      },
    ],
    then: {
      len: 1.8,
      night: 0.55,
      label: 'Fitchburg',
      posts: ['St. Anthony’s', 'we called it STA', 'I loved my teachers', 'it has since closed'],
      hang: [{ at: 1, title: 'The speech I got out of' }],
      say: [{ from: 0.4, to: 1.2, text: 'When I came back to Massachusetts, I barely spoke English.', ink: 'light' }],
    },
  },
  {
    id: 'speech',
    len: 2.8,
    night: 1,
    say: [
      {
        from: 0.05,
        to: 0.85,
        text: 'They voted me class president. There I was again, looking out at all these people and wondering what they saw in me.',
      },
      {
        from: 0.95,
        to: 1.7,
        text: 'Then I realized I’d have to give a graduation speech. I actually prayed I wouldn’t have to do it.',
      },
      {
        from: 1.85,
        to: 2.7,
        text: 'COVID cut the year short, and somewhere in the middle of all that uncertainty, an eighth grader was quietly relieved.',
      },
    ],
  },
  {
    id: 'car',
    len: 1.8,
    night: 0.6,
    say: [
      {
        from: 0.15,
        to: 0.95,
        text: 'At home, Dad and I started working out every day. Our family found a rhythm together.',
        low: true,
      },
      { from: 1.05, to: 1.7, text: 'We were happy.', low: true, big: true },
    ],
    then: {
      len: 1.4,
      night: 0.1,
      label: 'freshman year',
      posts: ['masks', 'new faces', 'another shutdown'],
      hang: [{ at: 1, title: 'Good morning, St. Bernard’s' }],
    },
  },
  {
    id: 'school',
    len: 4.6,
    night: 0.2,
    say: [
      {
        from: 0.05,
        to: 0.9,
        text: 'My freshman year of high school was masks, new faces and another shutdown every time we seemed to get going.',
        low: true,
      },
      {
        from: 1.15,
        to: 2.05,
        text: 'I’d just gotten out of giving one speech. So naturally, I joined a show where I’d have to speak every morning.',
        low: true,
      },
      { from: 2.25, to: 3.05, text: 'I wanted to get good at the thing I’d been praying to avoid.', low: true },
      {
        from: 3.3,
        to: 4.4,
        text: 'I also wrote down what I wanted next. Three sacks. A shot at class president. And a move from GarageBand to Logic.',
        low: true,
      },
    ],
    then: { len: 1.5, night: 1, hang: [{ at: 1, title: 'The call' }] },
  },
  {
    id: 'call',
    len: 2.6,
    night: 1,
    say: [
      { from: 0.15, to: 0.75, text: 'My coach called.' },
      {
        from: 0.95,
        to: 1.95,
        text: 'I hadn’t understood that I could be telling a friend about a movie one day and never sit down to lunch with him again.',
      },
      { from: 2.1, to: 2.6, text: 'I prayed and prayed.' },
    ],
  },
  {
    id: 'page',
    len: 1.5,
    night: 1,
    say: [{ from: 0.1, to: 1.4, text: 'Who am I praying to?', ink: 'dark', pen: true }],
    then: {
      len: 3.2,
      night: 0.5,
      label: 'junior year',
      posts: ['I’d grown up Hindu', 'in Catholic classrooms', 'I kept asking', 'I said thank you'],
      hang: [
        { at: 0.16, title: 'The questions I put on paper' },
        { at: 0.36, slip: 'Are we ever really alone?' },
        { at: 0.55, slip: 'How much can a person change and still be the same person?' },
        { at: 0.75, slip: 'If God knows where I’m going, what do I get to decide?' },
        { at: 1, title: 'Two days before graduation' },
      ],
    },
  },
  {
    id: 'campus',
    len: 2.7,
    night: 0,
    say: [
      {
        from: 0.05,
        to: 0.85,
        text: 'Then I walked into the Campus Center at WPI. People wanted to build things.',
        ink: 'dark',
      },
      {
        from: 0.95,
        to: 1.8,
        text: 'I always say there was love in the air, and I mean it in the least romantic way possible. I felt at home.',
        ink: 'dark',
      },
      { from: 1.95, to: 2.65, text: 'Two days before high school graduation, I got into WPI.', ink: 'dark' },
    ],
    then: {
      len: 1.2,
      night: 0.1,
      label: 'WPI',
      posts: ['first class', 'first week'],
      hang: [{ at: 1, title: 'The seat next to me' }],
    },
  },
  {
    id: 'seat',
    len: 2,
    night: 0.2,
    say: [
      {
        from: 0.05,
        to: 0.9,
        text: 'My first class after orientation was physics. I sat down next to a guy and we just started talking.',
      },
      {
        from: 1.05,
        to: 1.9,
        text: 'He became one of my closest friends and introduced me to his Coptic Orthodox community.',
      },
    ],
  },
  {
    id: 'shoes',
    len: 2.3,
    night: 0.6,
    say: [
      { from: 0.1, to: 1, text: 'When my Coptic friends showed me how they prayed, some things felt familiar.' },
      {
        from: 1.15,
        to: 2.15,
        text: 'Taking off shoes near the altar reminded me of going to the temple.',
        ink: 'dark',
      },
    ],
    then: {
      len: 1.4,
      night: 0.3,
      label: 'B-term',
      posts: ['on buses', 'in shop windows', 'on menus', 'at the station'],
      hang: [{ at: 1, title: 'A yellow tag in Japan' }],
    },
  },
  {
    id: 'fukui',
    len: 5.6,
    night: 0,
    say: [
      { from: 0.05, to: 0.7, text: 'A year later, B-term took me to Japan.' },
      {
        from: 0.85,
        to: 1.75,
        text: 'If you’d told me how much time I’d spend thinking about a tiny yellow tag on a crab’s claw, I wouldn’t have believed you.',
      },
      {
        from: 1.98,
        to: 2.68,
        text: 'Once you noticed that yellow tag, you started seeing it everywhere.',
        ink: 'dark',
      },
      { from: 2.95, to: 3.5, text: 'On buses. In shop windows. On menus.', low: true },
      { from: 3.8, to: 4.55, text: 'Where did this crab come from? Who caught it?', low: true },
      {
        from: 4.8,
        to: 5.55,
        text: 'Now you know where to look.',
        note: '三国港 is the port. 福若丸 is the boat.',
        low: true,
        big: true,
      },
    ],
    then: { len: 1.2, night: 0, label: 'and then', posts: ['still becoming.', 'still becoming.'] },
  },
];

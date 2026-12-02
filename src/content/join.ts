/**
 * Content for /join. Non-developers: edit the text between the quotes only.
 *
 * - Leave a meeting field out (or delete its line) if the club hasn't
 *   confirmed it. The page shows a fallback instead of a guess.
 * - To add a step, copy one `{ title, body }` block inside `steps`.
 * - Never publish a time, place or dues amount that isn't confirmed.
 */

export type JoinStep = {
  title: string;
  body: string;
};

export type JoinLink = {
  label: string;
  href: string;
};

export type JoinFaqEntry = {
  id: string;
  question: string;
  answer: string;
};

export type JoinContent = {
  intro: {
    headline: string;
    body: string;
  };
  gbm: {
    heading: string;
    body: string;
  };
  steps: JoinStep[];
  meeting: {
    time?: string;
    place?: string;
    dues?: string;
    // Shown for any field above that is unset.
    fallback: string;
  };
  cta: {
    label: string;
    href: string; // "/..." = in-app route, anything else = normal link
  };
  links: JoinLink[];
  privacy: string;
  faq: JoinFaqEntry[];
};

// GMB information and details confirmed by current TSA president, Rasita C., on 11/10/26

export const JOIN: JoinContent = {
  intro: {
    headline: "Yes, you can just show up.",
    body: "You don't need to be Thai or speak Thai. Everyone is welcome to join!",
  },

  gbm: {
    heading: "What's a GBM?",
    body: "GBM stands for general body meeting. It's our open meeting where we plan events, share updates, and hang out. Anyone can come, and you can leave whenever you want.",
  },

  steps: [
    {
      title: "Follow us on Instagram",
      body: "We post GBM dates and event updates at @umdtsa.",
    },
    {
      title: "Join our Discord Server",
      body: "GBM announcements are also posted here!",
    },
    {
      title: "Come to a GBM",
      body: "Show up, say hi, and see what we're about.",
    },
    {
      title: "Pick an event to help with",
      body: "Join a committee or just come to events. Both count.",
    },
  ],

  meeting: {
    time: "Every other Wednesday from 6pm to 8pm.",
    place: "ESJ or Tawes Hall. Room #s announced as GBM dates approach.",
    dues: "None",
    fallback: "GBM dates are posted on @umdtsa.",
  },

  cta: {
    // !!!: Do TODO only if club agrees to having an interest form
    // TODO: swap to the Google Form once the club confirms it exists and gives you the link.
    label: "Follow @umdtsa on Instagram",
    href: "https://www.instagram.com/umdtsa/",
  },

  privacy: "We use your name and email only to tell you about TSA events. Only club officers see responses.",

  links: [
    { label: "Follow us on Instagram", href: "https://www.instagram.com/umdtsa/"},
    { label: "Join our Discord", href: "https://discord.gg/2JbATXeegE" },
  ],

  faq: [
    {
      id: "do-i-need-to-be-thai",
      question: "Do I need to be Thai or speak Thai?",
      answer: "No. Everyone is welcome, and you don't need to speak Thai.",
    },
    {
      id: "is-there-a-cost",
      question: "Is there a cost to join?",
      answer: "No, there are no dues.",
    },
    {
      // TODO: awaiting club
      id: "can-i-come-to-just-one-event",
      question: "Can I come to just one event?",
      answer: "Yes. Come to as many or as few events as you like.",
    },
    {
      // TODO: awaiting club
      id: "do-i-have-to-join-a-committee",
      question: "Do I have to join a committee?",
      answer: "No. Committees are optional, and you can just come to events.",
    },
    {
      // TODO: awaiting club
      id: "how-do-i-hear-about-events",
      question: "How do I hear about events?",
      answer: "Follow @umdtsa on Instagram and join our Discord server.",
    },
  ],
};
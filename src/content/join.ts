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
};

export const JOIN: JoinContent = {
  intro: {
    headline: "Yes, you can just show up.",
    // TODO: awaiting club (confirm "no need to be Thai or speak Thai" before publishing)
    body: "You don't need to be Thai or speak Thai. You don't need to know anyone. Come as you are.",
  },

  gbm: {
    heading: "What's a GBM?",
    // TODO: awaiting club confirmation
    body: "GBM stands for general body meeting. It's our open meeting where we plan events, share updates, and hang out. Anyone can come, and you can leave whenever you want.",
  },

  steps: [
    {
      title: "Follow us on Instagram",
      body: "We post GBM dates and event updates at @umdtsa.",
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
    // TODO: awaiting club
    time: undefined,
    // TODO: awaiting club
    place: undefined,
    // TODO: awaiting club
    dues: undefined,
    fallback: "GBM dates are posted on @umdtsa.",
  },

  cta: {
    // TODO: awaiting club (the single next step they want a new person to take)
    label: "Follow @umdtsa on Instagram",
    href: "https://www.instagram.com/umdtsa/",
  },
};
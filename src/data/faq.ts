export interface FaqItem {
  q: string;
  a: string;
}

/**
 * Six, not fifteen. Answers match chefdeb.com/sharpen-2027/, except where the
 * move to Zoom (Dec 2026) changed them: "What's included?" and the two
 * virtual-format questions are worded from the client's virtual-event copy
 * doc, and the airport question came off with the rest of the travel content.
 */
export const faqs: FaqItem[] = [
  {
    q: "What's included?",
    a: 'Both live virtual workshop days on Zoom, breakout rooms, guided work on your 2027 One-Page Strategic Plan, and all worksheets and materials, sent to you ahead of time. Lunch breaks are built in; plan your own meal.',
  },
  {
    q: 'How do I step away when I’m attending online?',
    a: 'Arrange coverage for your business and for school pickup before the workshop. If you have a team, tell them who can make decisions while you’re unavailable. Put calls on hold during the live sessions. The questions that make stepping away difficult are exactly the ones I want you to bring to SHARPEN.',
  },
  {
    q: 'Will I be working with other owners?',
    a: 'Yes. We’ll meet live on Zoom and use breakout rooms so you can talk through business questions with other culinary and hospitality owners. You can take part from wherever you’re based.',
  },
  {
    q: 'Do I need to be a coaching client?',
    a: 'No. SHARPEN is open to any established food, beverage or hospitality business owner.',
  },
  {
    q: 'Will this apply to my kind of business?',
    a: "Restaurants, catering, personal chef work, bars, bakeries, hotels, private clubs — plus the businesses built around them: culinary-focused accounting firms, marketing agencies, food packaging companies. The group is mixed on purpose. There is no ONE plan for ALL food, beverage and hospitality businesses. That's the point — you build yours.",
  },
  {
    q: "What's the refund policy?",
    a: 'All tickets are non-refundable.',
  },
];

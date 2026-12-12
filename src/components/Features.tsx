const PILLARS = [
  {
    number: '01',
    title: 'Connect',
    description:
      'Meet like-minded entrepreneurs and ambitious individuals across Eluru who share your drive to build.',
  },
  {
    number: '02',
    title: 'Share',
    description:
      'Present your startup concepts, business ideas, and innovations to an encouraging local ecosystem.',
  },
  {
    number: '03',
    title: 'Collaborate',
    description:
      'Discover potential partners, teammates, and co-founders with complementary skills and vision.',
  },
  {
    number: '04',
    title: 'Grow',
    description:
      'Learn, network, and develop your entrepreneurial journey from early concept to real-world traction.',
  },
];

export function Features() {
  return (
    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {PILLARS.map((pillar) => (
        <div
          key={pillar.number}
          className="group rounded-xl border border-neutral-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#111216] dark:hover:border-neutral-700"
        >
          <span className="font-mono text-xs font-semibold tabular-nums text-blue-600 dark:text-blue-400">
            {pillar.number}
          </span>
          <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
            {pillar.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {pillar.description}
          </p>
        </div>
      ))}
    </div>
  );
}

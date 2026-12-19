import React from 'react';

/** Short and factual: trajectory and three differentiators, each backed by something a visitor can check on this site. */
const POINTS = [
  {
    title: 'Performance first',
    text: 'I focus on the behaviors people need to perform at work. In a SaaS enablement project, a call-based diagnostic helped uncover a product-knowledge gap and informed a targeted learning program.',
  },
  {
    title: 'Accessible by default',
    text: 'I consider accessibility from the storyboard stage, including keyboard navigation, contrast, captions and clear language. Selected portfolio demos have been checked for keyboard use, reflow and reduced motion; screen-reader testing is pending.',
  },
  {
    title: 'AI with human judgment',
    text: 'I use AI to accelerate prototyping and content development, while retaining ownership of learning objectives, design decisions, quality and accessibility.',
  },
];

export const About: React.FC = () => (
  <section id="about" aria-labelledby="about-title" className="scroll-mt-16 px-4 sm:px-6 lg:px-8 py-14 md:py-20">
    <div className="max-w-[1240px] mx-auto grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div>
        <h2 id="about-title" className="font-display text-[2rem] md:text-5xl md:leading-[1.15] font-bold tracking-tight text-plum mb-5">
          About me<span className="text-mint-ink">.</span>
        </h2>
        <p className="text-base md:text-lg text-ink leading-relaxed max-w-[62ch] mb-4">
          I'm a Senior Learning Experience Designer with 10+ years in digital learning, including 8 years in healthcare
          compliance training, alongside global SaaS sales enablement experience. I work in English and Spanish with
          cross-functional teams, subject-matter experts and enablement stakeholders.
        </p>
        <p className="text-base md:text-lg text-ink leading-relaxed max-w-[62ch]">Based in Querétaro, Mexico.</p>
      </div>
      <ul className="divide-y divide-lilac border-y border-lilac">
        {POINTS.map(p => (
          <li key={p.title} className="py-6 grid sm:grid-cols-[13rem_minmax(0,1fr)] gap-2 sm:gap-6">
            <h3 className="font-display text-xl font-bold text-plum">{p.title}</h3>
            <p className="text-base md:text-lg text-ink leading-relaxed">{p.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const stack = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "Tailwind",
  "PostgreSQL",
  "Prisma",
  "Docker",
];

const track = [...stack, ...stack];

export default function Stack() {
  return (
    <section id="stack" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
      <h3 className="mb-8 text-center text-3xl font-black">
        <span className="bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-transparent">
          Технологический стек
        </span>
      </h3>

      <div className="stack-marquee rounded-2xl border border-[#2e2e2e] bg-[#0f0f0f] py-6">
        <div className="stack-track flex w-max gap-4 px-4">
          {track.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="rounded-xl border border-[#3b2b13] bg-[#171717] px-5 py-3 text-sm font-semibold text-[#EA941B]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

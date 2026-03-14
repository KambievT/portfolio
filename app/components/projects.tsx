const projects = [
  {
    title: "Portfolio Platform",
    description:
      "Минималистичное портфолио с анимированными блоками и высокой скоростью загрузки.",
    stack: "Next.js • TypeScript • Tailwind",
  },
  {
    title: "CRM Dashboard",
    description:
      "Панель управления клиентами с фокусом на UX, аналитикой и ролями пользователей.",
    stack: "React • Node.js • PostgreSQL",
  },
  {
    title: "Launch Landing",
    description:
      "Конверсионный лендинг с адаптивной сеткой, анимациями и ясной структурой CTA.",
    stack: "Next.js • Motion UI • SEO",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
      <div className="mb-10 flex items-end justify-between gap-6">
        <h2 className="text-3xl font-black sm:text-4xl">
          <span className="bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-transparent">
            Избранные проекты
          </span>
        </h2>
        <span className="hidden text-sm text-[#9CA3AF] md:block">
          Последние кейсы и реализация
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, idx) => (
          <article
            key={project.title}
            className="group animate-slide-up rounded-3xl border border-[#2a2a2a] bg-[#111111]/90 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-[#EA941B]/60"
            style={{ animationDelay: `${idx * 120}ms` }}
          >
            <div className="mb-6 h-36 rounded-2xl bg-[linear-gradient(135deg,#EA941B_0%,#2f200c_50%,#090909_100%)] p-[1px]">
              <div className="flex h-full items-end rounded-2xl bg-[#111111] p-4">
                <span className="text-xs uppercase tracking-[0.2em] text-[#EA941B]">
                  case study
                </span>
              </div>
            </div>

            <h3 className="mb-3 text-xl font-bold text-white">{project.title}</h3>
            <p className="mb-5 text-sm leading-relaxed text-[#b3b3b3]">
              {project.description}
            </p>
            <p className="text-sm font-semibold text-[#EA941B]">{project.stack}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

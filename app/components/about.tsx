export default function About() {
  return (
    <section className="py-16 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
      <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg border-4 border-orange-400 flex-shrink-0 mb-8 md:mb-0">
        <img src="/me.png" alt="Фото" className="w-full h-full object-cover" />
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          Обо мне
        </h3>
        <p className="text-lg text-[#b3b3b3] leading-relaxed mb-4">
          Я — full-stack разработчик, создаю быстрые и современные
          веб-приложения. Люблю чистый код, UI с анимациями и новые технологии.
          Опыт: React, Next.js, Node.js, TypeScript, Tailwind, PostgreSQL.
        </p>
        <ul className="flex flex-wrap gap-3 mt-2">
          <li className="bg-[#232323] px-4 py-2 rounded-lg text-sm text-orange-400 font-semibold">
            React
          </li>
          <li className="bg-[#232323] px-4 py-2 rounded-lg text-sm text-orange-400 font-semibold">
            Next.js
          </li>
          <li className="bg-[#232323] px-4 py-2 rounded-lg text-sm text-orange-400 font-semibold">
            Node.js
          </li>
          <li className="bg-[#232323] px-4 py-2 rounded-lg text-sm text-orange-400 font-semibold">
            TypeScript
          </li>
          <li className="bg-[#232323] px-4 py-2 rounded-lg text-sm text-orange-400 font-semibold">
            Tailwind
          </li>
          <li className="bg-[#232323] px-4 py-2 rounded-lg text-sm text-orange-400 font-semibold">
            PostgreSQL
          </li>
        </ul>
      </div>
    </section>
  );
}

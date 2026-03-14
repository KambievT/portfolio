export default function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
      <div className="grid gap-8 rounded-3xl border border-[#2c2c2c] bg-[#101010] p-8 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div className="animate-slide-up">
          <h3 className="mb-4 text-3xl font-black">
            <span className="bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-transparent">
              Обо мне
            </span>
          </h3>
          <p className="mb-4 leading-relaxed text-[#b8b8b8]">
            Я проектирую и собираю веб-продукты, где дизайн и код работают как
            единая система. Люблю чистую архитектуру, микровзаимодействия и
            понятный пользовательский путь.
          </p>
          <p className="leading-relaxed text-[#9CA3AF]">
            Закрываю полный цикл: от идеи и прототипа до production, оптимизации
            и поддержки.
          </p>
        </div>

        <div className="grid gap-3">
          {[
            "4+ года в веб-разработке",
            "20+ завершённых проектов",
            "Фокус на performance и UX",
            "Работаю с продуктами любого масштаба",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-[#2c2c2c] bg-[#151515] px-4 py-3 text-sm text-[#d8d8d8]"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

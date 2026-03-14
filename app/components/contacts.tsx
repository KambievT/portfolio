const contactItems = [
  { label: "Email", value: "timur.dev@mail.com", href: "mailto:timur.dev@mail.com" },
  { label: "Telegram", value: "@timur_dev", href: "https://t.me/timur_dev" },
  { label: "GitHub", value: "github.com/timurdev", href: "https://github.com/timurdev" },
];

export default function Contacts() {
  return (
    <section id="contacts" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8">
      <div className="rounded-3xl border border-[#3a2a16] bg-gradient-to-br from-[#1a1209] via-[#0f0f0f] to-[#0b0b0b] p-8 md:p-10">
        <h3 className="mb-4 text-3xl font-black text-white">Последняя секция: контакты</h3>
        <p className="mb-8 max-w-2xl text-[#c9c9c9]">
          Готов подключиться к проекту: сделать редизайн, ускорить текущий
          продукт или разработать приложение с нуля. Напишите удобным способом.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-[#4a3316] bg-black/35 p-5 transition hover:-translate-y-1 hover:border-[#EA941B]"
            >
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#9CA3AF]">
                {item.label}
              </p>
              <p className="font-semibold text-[#EA941B] group-hover:text-white">
                {item.value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

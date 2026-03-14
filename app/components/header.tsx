const nav = [
  { label: "Проекты", href: "#projects" },
  { label: "Обо мне", href: "#about" },
  { label: "Стек", href: "#stack" },
  { label: "Контакты", href: "#contacts" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2a2a2a] bg-black/70 backdrop-blur-lg">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#"
          className="bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-2xl font-black text-transparent"
        >
          Timur.dev
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm font-semibold uppercase tracking-wide text-[#9CA3AF] transition"
            >
              <span className="group-hover:bg-gradient-to-r group-hover:from-[#EA941B] group-hover:to-[#84530F] group-hover:bg-clip-text group-hover:text-transparent">
                {item.label}
              </span>
              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-gradient-to-r from-[#EA941B] to-[#84530F] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

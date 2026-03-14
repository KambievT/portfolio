export default function Header() {
  return (
    <header className="my-10 border-b border-[#0b0b0b] pb-5">
      <div className="flex items-center justify-between mx-10">
        <h1 className="bg-gradient-to-r font-bold text-3xl from-[#EA941B] to-[#84530F] bg-clip-text text-transparent">
          Timur
        </h1>
        <nav className="flex items-center gap-5">
          <a
            href="#"
            className="font-semibold text-[#9CA3AF] hover:bg-gradient-to-r hover:from-[#EA941B] hover:to-[#84530F] hover:bg-clip-text hover:text-transparent transition"
          >
            Мои работы
          </a>

          <a
            href="#"
            className="font-semibold text-[#9CA3AF] hover:bg-gradient-to-r hover:from-[#EA941B] hover:to-[#84530F] hover:bg-clip-text hover:text-transparent transition"
          >
            Обо мне
          </a>

          <a
            href="#"
            className="font-semibold text-[#9CA3AF] hover:bg-gradient-to-r hover:from-[#EA941B] hover:to-[#84530F] hover:bg-clip-text hover:text-transparent transition"
          >
            Навыки и стек
          </a>

          <a
            href="#"
            className="font-semibold text-[#9CA3AF] hover:bg-gradient-to-r hover:from-[#EA941B] hover:to-[#84530F] hover:bg-clip-text hover:text-transparent transition"
          >
            Контакты
          </a>
        </nav>
      </div>
    </header>
  );
}

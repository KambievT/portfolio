export default function Footer() {
  return (
    <footer className="border-t border-[#242424] bg-black/80">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-[#9CA3AF] md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} Timur. Все права защищены.</p>
        <p className="text-center">
          Сделано с акцентом на скорость, анимации и современный UI.
        </p>
      </div>
    </footer>
  );
}

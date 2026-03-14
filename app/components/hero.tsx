import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:px-8"
    >
      <div className="animate-slide-up space-y-7">
        <p className="inline-flex rounded-full border border-[#3f2a0e] bg-[#1a1a1a] px-4 py-1 text-sm text-[#EA941B]">
          Full-Stack разработчик
        </p>

        <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
          Создаю быстрые,
          <span className="block bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-transparent">
            стильные digital-продукты
          </span>
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-[#9CA3AF]">
          Полный редизайн интерфейсов, анимации, продуманная структура и
          уверенный full-stack под капотом — от лендингов до сложных платформ.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-gradient-to-r from-[#EA941B] to-[#84530F] px-6 py-3 font-bold text-white shadow-[0_8px_30px_rgba(234,148,27,0.25)] transition hover:-translate-y-1"
          >
            Смотреть работы
          </a>
          <a
            href="#contacts"
            className="rounded-xl border border-[#434343] px-6 py-3 font-bold text-[#d1d5db] transition hover:border-[#EA941B] hover:text-[#EA941B]"
          >
            Обсудить проект
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-fit animate-float">
        <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-[#EA941B]/40 to-[#84530F]/20 blur-2xl" />
        <div className="overflow-hidden rounded-[2rem] border border-[#2f2f2f] bg-[#111111] p-3 shadow-2xl">
          <Image
            src="/me.png"
            alt="Тимур"
            width={540}
            height={540}
            className="h-auto w-[340px] rounded-[1.4rem] object-cover sm:w-[430px]"
            priority
          />
        </div>
      </div>
    </section>
  );
}

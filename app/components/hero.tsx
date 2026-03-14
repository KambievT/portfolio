import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden my-20 px-6 max-w-6xl mx-auto flex items-center justify-between">
      <div className="hero-blob animate-float" aria-hidden="true" />

      <div className="max-w-lg z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
          Full-Stack <br />
          <span className="bg-gradient-to-r from-[#EA941B] to-[#84530F] bg-clip-text text-transparent">
            Developer
          </span>
        </h1>

        <p className="text-[#9CA3AF] max-w-md mt-5">
          Разрабатываю быстрые и современные веб-приложения —от лендингов до
          сложных full-stack систем.
        </p>

        <div className="flex gap-5 mt-6">
          <button className="bg-gradient-to-r from-[#EA941B] to-[#84530F] text-white rounded-lg px-6 py-4 shadow-lg">
            Смотреть работы
          </button>
          <button className="border border-[#858991] text-[#9CA3AF] rounded-lg px-6 py-4 shadow-lg`">
            Связаться со мной
          </button>
        </div>
      </div>

      <div className="z-10">
        <Image src="/me.png" alt="Hero Image" width={500} height={500} />
      </div>
    </section>
  );
}

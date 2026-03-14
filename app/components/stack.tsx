"use client";

import { useRef, useEffect, useState } from "react";

const stack = [
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "Tailwind",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
];

// Дублируем стек для бесконечной карусели
const carouselStack = [...stack, ...stack];

export default function Stack() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let animationFrame: number;
    let pos = 0;
    const speed = 1.2; // px per frame

    function animate() {
      if (!isPaused) {
        pos -= speed;
        if (Math.abs(pos) >= track.scrollWidth / 2) {
          pos = 0;
        }
        track.style.transform = `translateX(${pos}px)`;
      }
      animationFrame = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, [isPaused]);

  return (
    <section className="py-12 max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent text-center">
        Мой стек технологий
      </h3>
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ height: 120 }}
      >
        <div
          ref={trackRef}
          className="flex gap-8 px-2"
          style={{ willChange: "transform" }}
        >
          {carouselStack.map((tech, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-[#232323] rounded-xl p-6 shadow-md hover:scale-105 transition-transform duration-300 min-w-[120px]"
              style={{ width: 120 }}
            >
              <img src={tech.icon} alt={tech.name} className="w-12 h-12 mb-3" />
              <span className="text-orange-400 font-semibold text-lg">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center text-sm text-[#b3b3b3] mt-4">
        Наведите курсор, чтобы остановить карусель
      </div>
    </section>
  );
}

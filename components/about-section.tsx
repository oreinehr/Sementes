"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export function AboutSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="quem-somos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Texto */}
          <div data-aos="fade-right">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#9FC33C] mb-6">
              Quem somos?
            </h2>
            <div className="text-[#9FC33C] text-lg leading-relaxed space-y-2 ml-6">
              <p>
                O Sementes do Fundão nasce com a proposta de cultivar sonhos, talentos e expressões criativas dentro da
                sala de aula. Mais que um projeto educacional, ele é um movimento de incentivo à descoberta e ao
                florescimento das habilidades individuais de cada estudante.
              </p>
              <p>
                Através de atividades que estimulam a imaginação, a experimentação e a expressão artística, o projeto
                promove um ambiente fértil para que crianças e jovens possam explorar seus potenciais, transformando
                ideias em realizações.
              </p>
            </div>
          </div>

          {/* Imagem */}
          <div className="flex justify-center" data-aos="fade-left">
            <img src="/group.svg" alt="Descrição da imagem" className="w-sm max-w-md" />
          </div>
        </div>
      </div>
    </section>
  );
}

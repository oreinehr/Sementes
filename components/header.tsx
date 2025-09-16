"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

export function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // rolando para baixo
        setIsVisible(false);
      } else {
        // rolando para cima
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 w-full bg-white shadow-sm transition-transform duration-300 z-50",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 relative">
          {/* Logo à esquerda */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <img className="w-60" src="/logo.svg" alt="Logo" />
            </div>
          </div>

          {/* Centralizando os links de navegação */}
          <nav className="absolute left-1/2 transform -translate-x-1/2 flex space-x-8">
            <a href="#musicas" className="text-[#9FC33C] hover:text-gray-900 font-medium">
              Músicas
            </a>
            <a href="#quem-somos" className="text-[#9FC33C] hover:text-gray-900 font-medium">
              Quem somos?
            </a>
            <a href="#contato" className="text-[#9FC33C] hover:text-gray-900 font-medium">
              Dúvidas e Contato
            </a>
          </nav>

          {/* Botão de "Ajudar" à direita */}
          <Button className="bg-[#9FC33C] text-white px-6 py-2 rounded-full">
            Ajudar ↗
          </Button>
        </div>
      </div>
    </header>
  );
}

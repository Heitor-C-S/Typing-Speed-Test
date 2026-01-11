"use client";

import { useState } from "react";
import MobileDropDown from "./MobileDropDown";

export default function DiffBar() {
  const Diffs = ["Easy", "Medium", "Hard"];

  // Estado da seleção atual
  const [diff, setSelectedDiff] = useState("Easy");

  // Estado para abrir/fechar o dropdown (Mobile)
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectNewDiff = (diff: string) => {
    setSelectedDiff(diff);
    setIsOpen(false); // Fecha o menu ao selecionar uma opção
    // alert("Dificuldade selecionada: " + value);
    return diff;
  };

  return (
    <>
      {/* 📱 VERSÃO MOBILE: Botão Trigger (Aparece só em telas pequenas) */}
      <div className="relative md:hidden w-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full px-4 py-2 bg-neutral-900 text-white rounded-xl border border-neutral-700 hover:border-blue-400 transition-colors"
        >
          <span className="text-neutral-200 text-sm">{diff}</span>
          {/* Ícone Chevron que gira */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={`w-5 h-5 ml-2 text-neutral-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </button>

        {isOpen && (
          <MobileDropDown
            dropdownOptions={Diffs}
            activeOption={diff}
            handleClick={handleSelectNewDiff}
          />
        )}
      </div>

      {/* 💻 VERSÃO DESKTOP: Barra Lateral (Aparece só em telas médias ou maiores) */}
      <div className="hidden w-auto md:flex align-center items-center gap-3 pr-4 xl:px-4">
        <span className="text-neutral-400 text-lg">Difficulty: </span>
        {Diffs.map((value) => (
          <button
            key={value}
            onClick={() => handleSelectNewDiff(value)}
            className={`px-2 py-1 cursor-pointer border rounded-lg overflow-hidden transition-colors ${
              diff === value
                ? "border-blue-400 text-blue-400 bg-neutral-900" // Estilo Ativo
                : "border-neutral-400 text-neutral-300 hover:border-blue-400 hover:text-blue-400" // Estilo Inativo
            }`}
          >
            {value}
          </button>
        ))}
      </div>
    </>
  );
}

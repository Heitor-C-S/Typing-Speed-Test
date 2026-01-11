"use client";

import { useState } from "react";
import MobileDropDown from "./MobileDropDown";

export default function ModeBar() {
  const Modes = ["Timed(60s)", "Passage"];

  // Estado da seleção atual
  const [active, setActive] = useState("Timed(60s)");

  // Estado para abrir/fechar o dropdown (Mobile)
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (value: string) => {
    setActive(value);
    setIsOpen(false); // Fecha o menu ao selecionar uma opção
    // alert("Dificuldade selecionada: " + value);
  };

  return (
    <>
      <div className="relative md:hidden w-full md:w-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full px-4 py-2 bg-neutral-900 text-white rounded-xl border border-neutral-700 hover:border-blue-400 transition-colors"
        >
          <span className="text-neutral-200 text-sm">{active}</span>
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

        {isOpen ? (
          <MobileDropDown
            dropdownOptions={Modes}
            activeOption={active}
            handleClick={handleClick}
          />
        ) : (
          <></> //caso nao esteja aberto, ele so faz um fragment vazio, foi a forma q eu achei mas deve ter outra mais eficiente
        )}
      </div>

      <div className="hidden w-auto md:flex align-center items-center gap-3 pl-4">
        <span className="text-neutral-400 text-lg">Mode: </span>
        {Modes.map((value) => (
          <button
            key={value}
            onClick={() => handleClick(value)}
            className={`px-2 py-1 cursor-pointer border rounded-md overflow-hidden transition-colors ${
              active === value
                ? " border border-blue-400 text-blue-400 bg-neutral-900"
                : " border-neutral-400 text-neutral-300 hover:border-blue-400 hover:text-blue-400"
            }
 `}
          >
            {value}
          </button>
        ))}
      </div>
    </>
  );
}

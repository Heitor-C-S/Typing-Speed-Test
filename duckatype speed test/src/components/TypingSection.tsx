import { useState, useEffect, useRef } from "react";

interface TypingSectionProps {
  textData: string;
}

export default function TypingSection({ textData }: TypingSectionProps) {
  const targetWords = textData.split(" ");

  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [currentInput, setCurrentInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  // Referência para manter o foco no input
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 1. Lógica da Barra de Espaço
    if (e.key === " ") {
      e.preventDefault();

      // Salva o que foi digitado no histórico
      setHistory((prev) => [...prev, currentInput]);

      setActiveWordIndex((prev) => prev + 1);
      setCurrentInput("");
      return;
    }

    // 2. Lógica do Backspace (Voltar Palavra)
    if (e.key === "Backspace" && currentInput.length === 0) {
      if (activeWordIndex === 0) return;

      const previousIndex = activeWordIndex - 1;
      const previousTyped = history[previousIndex];
      const previousTarget = targetWords[previousIndex];

      // Só permite voltar se a palavra anterior estiver errada
      if (previousTyped === previousTarget) {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      setCurrentInput(previousTyped);
      setHistory((prev) => prev.slice(0, -1));
      setActiveWordIndex(previousIndex);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentInput(e.target.value);
  };

  // Mantém o foco no input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="py-8 relative" onClick={() => inputRef.current?.focus()}>
      <div className="text-4xl leading-relaxed font-mono">
        {targetWords.map((word, index) => {
          // --- BLOCO 1: Palavras Passadas (Histórico) ---
          if (index < activeWordIndex) {
            const typedWord = history[index];
            // Verifica se a palavra inteira está correta
            if (typedWord === word) {
              return (
                <span key={index} className="text-green-500">
                  {word}{" "}
                </span>
              );
            }
            // Se houve erro, renderiza letra por letra para marcar o erro
            return (
              <span key={index} className="relative">
                {word.split("").map((char, charIndex) => {
                  const charTyped = typedWord[charIndex];
                  return (
                    <span
                      key={charIndex}
                      className={
                        char === charTyped
                          ? "text-green-500"
                          : "text-red-500 underline"
                      }
                    >
                      {char}
                    </span>
                  );
                })}
                {/* Mostra letras extras que o usuário digitou a mais, se houver */}
                {typedWord.length > word.length && (
                  <span className="text-red-700 decoration-wavy underline">
                    {typedWord.slice(word.length)}
                  </span>
                )}{" "}
              </span>
            );
          }

          // --- BLOCO 2: Palavra Ativa (Sendo digitada) ---
          if (index === activeWordIndex) {
            return (
              <span key={index} className="whitespace-nowrap">
                {word.split("").map((char, charIndex) => {
                  const charTyped = currentInput[charIndex];
                  let charClassName = "";

                  if (charIndex < currentInput.length) {
                    // Passado: Já digitou
                    charClassName =
                      char === charTyped
                        ? "text-green-500"
                        : "text-red-500 underline";
                  } else if (charIndex === currentInput.length) {
                    // Presente: Cursor
                    charClassName =
                      "bg-gray-500 text-white rounded px-0.5 animate-pulse";
                  } else {
                    // Futuro: Ainda não digitou
                    charClassName = "text-gray-400";
                  }

                  return (
                    <span key={charIndex} className={charClassName}>
                      {char}
                    </span>
                  );
                })}{" "}
              </span>
            );
          }

          // --- BLOCO 3: Palavras Futuras ---
          return (
            <span key={index} className="text-gray-400 opacity-50">
              {word}{" "}
            </span>
          );
        })}
      </div>

      <input
        ref={inputRef}
        type="text"
        value={currentInput}
        onKeyDown={handleKeyDown}
        onChange={handleChange}
        className="opacity-0 absolute top-0 left-0 w-full h-full cursor-default"
        autoFocus
        onBlur={() => inputRef.current?.focus()}
      />
    </div>
  );
}

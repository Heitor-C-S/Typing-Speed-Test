export default function DiffBar() {
  const Diffs = ["Easy", "Medium", "Hard"];

  return (
    <div className="flex  rounded-xl overflow-hidden">
      {/* Container com borda única */}
      {Diffs.map((value, index) => (
        <div key={value} className="flex items-center">
          <button
            className="px-4 py-2 hover:bg-neutral-800 transition-colors cursor-pointer text-neutral-300"
            onClick={() => handleClick(value)}
          >
            {value}
          </button>

          {/* Renderização Condicional da Barra */}
          {index <= Diffs.length - 2 && (
            <div className="w-[1px] h-7 bg-neutral-700"></div>
          )}
        </div>
      ))}
    </div>
  );
}

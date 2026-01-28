type mobileDropDownProps = {
  dropdownOptions: string[];
  activeOption: string;
  handleClick: (value: string) => void;
};

export default function MobileDropDown({
  dropdownOptions,
  activeOption,
  handleClick,
}: mobileDropDownProps) {
  return (
    <div className="absolute mt-2 w-full flex flex-col bg-neutral-800 items-center divide-y divide-neutral-700 justify-between gap-2 rounded-xl z-50">
      {dropdownOptions.map((option) => (
        <button
          key={option}
          onClick={() => handleClick(option)}
          className="flex flex-row w-full px-4 py-2 items-center align-center gap-1"
        >
          {option === activeOption ? (
            <div className="w-5 h-5 rounded-full border-8 border-blue-400 bg-neutral-900" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-neutral-400" />
          )}
          <span className="items-center text-sm">{option}</span>
        </button>
      ))}
    </div>
  );
}

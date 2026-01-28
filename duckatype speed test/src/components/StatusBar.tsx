type StatusBarProps = {
  WPM: number;
  Accuracy: number;
  Time: string;
};

export default function StautsBar({ WPM, Accuracy, Time }: StatusBarProps) {
  return (
    <div className="flex flex-row w-full md:w-min justify-between divide-x divide-neutral-700 ">
      <div className="flex flex-col w-full md:w-auto md:pr-4 md:flex-row gap-2 items-center">
        <span className="text-neutral-400 text-lg">WPM: </span>
        <span className="text-white text-2xl text-bold">{WPM}</span>
      </div>
      <div className="flex flex-col w-full md:w-auto md:px-4 md:flex-row items-center gap-2 ">
        <span className="text-neutral-400 text-lg">Accuracy: </span>
        <span className="text-white text-2xl text-bold">{Accuracy}%</span>
      </div>
      <div className=" flex flex-col w-full md:w-auto md:px-4 md:flex-row items-center align-center gap-2">
        <span className="text-neutral-400 text-lg">Time: </span>
        <span className="text-white text-2xl text-bold">{Time}</span>
      </div>
    </div>
  );
}

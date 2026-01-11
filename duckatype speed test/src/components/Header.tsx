import React from "react";

type Props = {
  PersonalBest: number;
};

export default function Header({ PersonalBest }: Props) {
  return (
    <header className="flex items-center justify-between w-full px-6 md:px-8 xl-px:12  md:py-8">
      <img
        src="/logo-large.svg"
        alt="large logo"
        width={266}
        height={200}
        className="hidden md:block"
      />
      <img
        src="/logo-small.svg"
        alt="small logo"
        width={40}
        height={40}
        className="block md:hidden"
      />
      <div className="flex items-center justify-between gap-2">
        <img
          src="/icon-personal-best.svg"
          alt="pb icon"
          width={32}
          height={32}
        />
        <span className="hidden md:block text-neutral-400">Personal Best:</span>
        <span className="block md:hidden">Best:</span>
        <span>{PersonalBest} WPM</span>
      </div>
    </header>
  );
}

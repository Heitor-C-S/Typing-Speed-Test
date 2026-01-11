import "./Home.css";
import Header from "../../components/Header.tsx";
import StatusBar from "../../components/StatusBar.tsx";
import DiffBar from "../../components/DiffBar.tsx";
import ModeBar from "../../components/ModeBar.tsx";
import TypingSection from "../../components/TypingSection.tsx";
import data from "../../assets/data.json";

export default function Home() {
  const textString = data.easy[0].text;

  return (
    <div className="flex flex-col bg-neutral-900 w-full items-center pt-2 justify-between">
      <Header PersonalBest={120} />
      <div className="flex flex-col w-full divide-y divide-neutral-700  px-6 md:px-8 xl:px-12  ">
        <section className="flex flex-col w-full justify-between md:flex-col xl:flex-row pt-4 pb-4 gap-y-3 items-center md:items-start xl:items-center ">
          <StatusBar WPM={100} Accuracy={96} Time="0:00" />
          <div className="flex flex-row w-full xl:w-auto items-center gap-x-3 md:gap-x-0 md:divide-x divide-neutral-700 ">
            <DiffBar />
            <ModeBar />
          </div>
        </section>
        <TypingSection textData={textString} />
      </div>
    </div>
  );
}

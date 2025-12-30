"use client";
import { useState } from "react";
import generateRandomArray from "../utils/random-array";
import BubbleSort from "./components/algo/sorting/bubble-sort";
import QuickSort from "./components/algo/sorting/quick-sort";
import MergeSort from "./components/algo/sorting/merge-sort";
import InsertionSort from "./components/algo/sorting/insertion-sort";
import SelectionSort from "./components/algo/sorting/selection-sort";
import CocktailSort from "./components/algo/sorting/cocktail-sort";
import HeapSort from "./components/algo/sorting/heap-sort";
import TimSort from "./components/algo/sorting/tim-sort";
import IntroSort from "./components/algo/sorting/intro-sort";
import ShellSort from "./components/algo/sorting/shell-sort";
import PancakeSort from "./components/algo/sorting/pancake-sort";
import StoogeSort from "./components/algo/sorting/stooge-sort";
import SleepSort from "./components/algo/sorting/sleep-sort";
import CycleSort from "./components/algo/sorting/cycle-sort";
import OddEvenSort from "./components/algo/sorting/odd-even-sort";
import SmoothSort from "./components/algo/sorting/smooth-sort";
import TournamentSort from "./components/algo/sorting/tournament-sort";
import CombSort from "./components/algo/sorting/comb-sort";

export default function Home() {
  const [randomArray, setRandomArray] = useState(() => generateRandomArray());
  const [trigger, setTrigger] = useState(false);
  return (
    <main className="max-w-6xl flex flex-col mx-auto space-y-12 realative">
      <div className="flex gap-4 justify-center items-center sticky top-4 py-4 z-10 bg-black rounded-full">
        <button
          className="
  px-6 py-2 rounded-lg font-semibold
  bg-linear-to-br from-emerald-400 to-green-500
  text-black
  shadow-lg shadow-emerald-500/30
  hover:scale-[1.02] active:scale-[0.97]
  transition
"
          onClick={() => setTrigger(true)}
        >
          Sort
        </button>
        <button
          className="
  px-6 py-2 rounded-lg font-semibold
  bg-linear-to-br from-amber-400 to-orange-500
  text-black
  shadow-lg shadow-orange-500/30
  hover:scale-[1.02] active:scale-[0.97]
  transition
"
          onClick={() => setRandomArray(generateRandomArray())}
        >
          Reset
        </button>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <BubbleSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Bubble Sort"
        />
        <QuickSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="QuickSort"
        />
        <MergeSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Merge Sort"
        />
        <InsertionSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Insertion Sort"
        />
        <SelectionSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Selection Sort"
        />
        <CocktailSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Cocktail Sort"
        />
        <HeapSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Heap Sort"
        />
        <TimSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Tim Sort"
        />
        <IntroSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Intro Sort"
        />
        <ShellSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Shell Sort"
        />
        <PancakeSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Pancake Sort"
        />
        <StoogeSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Stooge Sort"
        />
        <SleepSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Sleep Sort"
        />
        <CycleSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Cycle Sort"
        />
        <OddEvenSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Odd-Even Sort"
        />
        <SmoothSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Smooth Sort"
        />
        <TournamentSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Tournament Sort"
        />
        <CombSort
          inputArray={randomArray}
          trigger={trigger}
          algoName="Comb Sort"
        />
      </div>
    </main>
  );
}

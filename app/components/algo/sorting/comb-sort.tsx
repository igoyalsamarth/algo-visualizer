"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function CombSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function combSort(arr: number[]) {
    const shrink = 1.3;
    let gap = arr.length;
    let sorted = false;

    while (!sorted) {
      gap = Math.floor(gap / shrink);
      if (gap <= 1) {
        gap = 1;
        sorted = true;
      }

      for (let i = 0; i + gap < arr.length; i++) {
        if (arr[i] > arr[i + gap]) {
          [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
          sorted = false;
          setArray([...arr]);
          await sleep();
        }
      }
    }
  }
  useEffect(() => {
    const reset = async () => {
      setArray([...inputArray]);
    };
    reset();
  }, [inputArray]);

  useEffect(() => {
    if (!trigger) return;

    const start = async () => {
      await combSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

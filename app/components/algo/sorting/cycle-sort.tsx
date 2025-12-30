"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function CycleSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;

  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function cycleSort(arr: number[]) {
    const n = arr.length;

    for (let start = 0; start < n - 1; start++) {
      let item = arr[start];
      let pos = start;

      for (let i = start + 1; i < n; i++) if (arr[i] < item) pos++;

      if (pos === start) continue;

      while (item === arr[pos]) pos++;

      [arr[pos], item] = [item, arr[pos]];
      setArray([...arr]);
      await sleep();

      while (pos !== start) {
        pos = start;

        for (let i = start + 1; i < n; i++) if (arr[i] < item) pos++;

        while (item === arr[pos]) pos++;

        [arr[pos], item] = [item, arr[pos]];
        setArray([...arr]);
        await sleep();
      }
    }

    return arr;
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
      await cycleSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

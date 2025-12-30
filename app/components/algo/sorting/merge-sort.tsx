"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function MergeSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;

  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function mergeSort(arr: number[]) {
    async function sort(start: number, end: number) {
      if (end - start <= 1) return;

      const mid = Math.floor((start + end) / 2);

      await sort(start, mid);
      await sort(mid, end);

      const temp: number[] = [];
      let i = start,
        j = mid;

      while (i < mid && j < end) {
        if (arr[i] <= arr[j]) {
          temp.push(arr[i++]);
        } else {
          temp.push(arr[j++]);
        }
      }

      while (i < mid) temp.push(arr[i++]);
      while (j < end) temp.push(arr[j++]);

      for (let k = 0; k < temp.length; k++) {
        arr[start + k] = temp[k];
        setArray([...arr]); // 🔁 redraw bars
        await sleep(); // ⏳ animation pause
      }
    }

    await sort(0, arr.length);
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
      await mergeSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

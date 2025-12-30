"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function PancakeSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function pancakeSort(arr: number[]) {
    function flip(k: number) {
      let i = 0;
      while (i < k) {
        [arr[i], arr[k]] = [arr[k], arr[i]];
        i++;
        k--;
      }
    }

    const n = arr.length;

    for (let size = n; size > 1; size--) {
      let maxIndex = 0;
      for (let i = 1; i < size; i++) {
        if (arr[i] > arr[maxIndex]) {
          maxIndex = i;
        }
      }

      if (maxIndex !== size - 1) {
        flip(maxIndex);
        setArray([...arr]);
        await sleep();

        flip(size - 1);
        setArray([...arr]);
        await sleep();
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
      await pancakeSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

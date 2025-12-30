"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function QuickSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function quickSort(arr: number[], left = 0, right = arr.length - 1) {
    if (left >= right) return;

    const pivot = arr[right];
    let i = left;

    for (let j = left; j < right; j++) {
      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;

        setArray([...arr]);
        await sleep();
      }
    }

    [arr[i], arr[right]] = [arr[right], arr[i]];
    setArray([...arr]);
    await sleep();

    await quickSort(arr, left, i - 1);
    await quickSort(arr, i + 1, right);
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
      await quickSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

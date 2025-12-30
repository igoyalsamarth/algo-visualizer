"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function StoogeSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function stoogeSort(arr: number[]) {
    async function stooge(l: number, h: number) {
      if (l >= h) return;

      if (arr[l] > arr[h]) {
        [arr[l], arr[h]] = [arr[h], arr[l]];
        setArray([...arr]);
        await sleep();
      }

      if (h - l + 1 > 2) {
        const t = Math.floor((h - l + 1) / 3);

        await stooge(l, h - t);
        await stooge(l + t, h);
        await stooge(l, h - t);
      }
    }

    await stooge(0, arr.length - 1);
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
      await stoogeSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

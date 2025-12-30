"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function SmoothSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function smoothSort(arr: number[]) {
    async function sift(n: number, i: number) {
      while (i * 2 + 1 < n) {
        let j = i * 2 + 1;
        if (j + 1 < n && arr[j] < arr[j + 1]) j++;

        if (arr[i] >= arr[j]) break;

        [arr[i], arr[j]] = [arr[j], arr[i]];
        i = j;

        setArray([...arr]);
        await sleep();
      }
    }

    for (let i = Math.floor(arr.length / 2); i >= 0; i--) {
      await sift(arr.length, i);
    }

    for (let end = arr.length - 1; end > 0; end--) {
      [arr[0], arr[end]] = [arr[end], arr[0]];
      setArray([...arr]);
      await sleep();

      await sift(end, 0);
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
      await smoothSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

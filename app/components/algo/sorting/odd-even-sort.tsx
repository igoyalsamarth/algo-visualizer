"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function OddEvenSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;

  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function oddEvenSort(arr: number[]) {
    let sorted = false;

    while (!sorted) {
      sorted = true;

      for (let i = 1; i < arr.length - 1; i += 2) {
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          sorted = false;
          setArray([...arr]);
          await sleep();
        }
      }

      for (let i = 0; i < arr.length - 1; i += 2) {
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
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
      await oddEvenSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

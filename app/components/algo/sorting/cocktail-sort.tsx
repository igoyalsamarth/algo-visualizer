"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function CocktailSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function cocktailSort(arr: number[]) {
    let start = 0;
    let end = arr.length - 1;
    let swapped = true;

    while (swapped) {
      swapped = false;

      for (let i = start; i < end; i++) {
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          setArray([...arr]);
          swapped = true;
          await sleep();
        }
      }

      if (!swapped) break;

      swapped = false;
      end--;

      for (let i = end; i > start; i--) {
        if (arr[i] < arr[i - 1]) {
          [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
          setArray([...arr]);
          swapped = true;
          await sleep();
        }
      }

      start++;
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
      await cocktailSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function BubbleSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function bubbleSort(localArray: number[]) {
    const n = localArray.length;
    let swapped: boolean;

    for (let i = 0; i < n - 1; i++) {
      swapped = false;

      for (let j = 0; j < n - i - 1; j++) {
        if (localArray[j] > localArray[j + 1]) {
          [localArray[j], localArray[j + 1]] = [
            localArray[j + 1],
            localArray[j],
          ];
          setArray([...localArray]);
          await sleep();
          swapped = true;
        }
      }

      if (!swapped) {
        break;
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
      await bubbleSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

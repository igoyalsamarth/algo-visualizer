"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function TimSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function timSort(arr: number[]) {
    const n = arr.length;
    const RUN = 32;

    async function insertionSort(left: number, right: number) {
      for (let i = left + 1; i <= right; i++) {
        let j = i;
        while (j > left && arr[j - 1] > arr[j]) {
          [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
          setArray([...arr]);
          await sleep();
          j--;
        }
      }
    }

    async function merge(l: number, m: number, r: number) {
      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);

      let i = 0,
        j = 0,
        k = l;

      while (i < left.length && j < right.length) {
        arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        setArray([...arr]);
        await sleep();
      }

      while (i < left.length) {
        arr[k++] = left[i++];
        setArray([...arr]);
        await sleep();
      }

      while (j < right.length) {
        arr[k++] = right[j++];
        setArray([...arr]);
        await sleep();
      }
    }

    for (let i = 0; i < n; i += RUN) {
      await insertionSort(i, Math.min(i + RUN - 1, n - 1));
    }

    for (let size = RUN; size < n; size *= 2) {
      for (let left = 0; left < n; left += 2 * size) {
        const mid = left + size - 1;
        const right = Math.min(left + 2 * size - 1, n - 1);

        if (mid < right) {
          await merge(left, mid, right);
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
      await timSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

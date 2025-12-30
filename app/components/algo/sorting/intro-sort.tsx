"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function IntroSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function introSort(arr: number[]) {
    const n = arr.length;
    const maxDepth = Math.floor(2 * Math.log2(n));

    async function insertionSort(l: number, r: number) {
      for (let i = l + 1; i <= r; i++) {
        let j = i;
        while (j > l && arr[j - 1] > arr[j]) {
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          setArray([...arr]);
          await sleep();
          j--;
        }
      }
    }

    async function heapify(n: number, i: number, offset: number) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      if (l < n && arr[offset + l] > arr[offset + largest]) largest = l;
      if (r < n && arr[offset + r] > arr[offset + largest]) largest = r;

      if (largest !== i) {
        [arr[offset + i], arr[offset + largest]] = [
          arr[offset + largest],
          arr[offset + i],
        ];

        setArray([...arr]);
        await sleep();

        await heapify(n, largest, offset);
      }
    }

    async function heapSortRange(l: number, r: number) {
      const size = r - l + 1;

      for (let i = Math.floor(size / 2) - 1; i >= 0; i--) {
        await heapify(size, i, l);
      }

      for (let i = size - 1; i > 0; i--) {
        [arr[l], arr[l + i]] = [arr[l + i], arr[l]];
        setArray([...arr]);
        await sleep();

        await heapify(i, 0, l);
      }
    }

    async function partition(l: number, r: number) {
      const pivot = arr[r];
      let i = l;

      for (let j = l; j < r; j++) {
        if (arr[j] <= pivot) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
          await sleep();
          i++;
        }
      }

      [arr[i], arr[r]] = [arr[r], arr[i]];
      setArray([...arr]);
      await sleep();

      return i;
    }

    async function sort(l: number, r: number, depth: number) {
      const size = r - l + 1;

      if (size < 16) {
        await insertionSort(l, r);
        return;
      }

      if (depth === 0) {
        await heapSortRange(l, r);
        return;
      }

      const p = await partition(l, r);
      await sort(l, p - 1, depth - 1);
      await sort(p + 1, r, depth - 1);
    }

    await sort(0, n - 1, maxDepth);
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
      await introSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

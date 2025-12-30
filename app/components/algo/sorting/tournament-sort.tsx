"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function TournamentSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;
  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function tournamentSort(arr: number[]) {
    const n = arr.length;
    const tree = Array(2 * n).fill(null);

    for (let i = 0; i < n; i++) tree[n + i] = arr[i];

    for (let i = n - 1; i > 0; i--)
      tree[i] = Math.min(tree[i * 2], tree[i * 2 + 1]);

    for (let i = 0; i < n; i++) {
      const min = tree[1];
      arr[i] = min;

      let idx = tree.indexOf(min, n);
      tree[idx] = Infinity;

      while (idx > 1) {
        idx >>= 1;
        tree[idx] = Math.min(tree[idx * 2], tree[idx * 2 + 1]);
      }

      setArray([...arr]);
      await sleep();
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
      await tournamentSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

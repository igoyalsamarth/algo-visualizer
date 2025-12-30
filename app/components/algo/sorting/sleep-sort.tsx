"use client";
import sleep from "@/utils/sleep";
import { useEffect, useState } from "react";
import Graph from "../../graph";

export default function SleepSort({
  inputArray,
  trigger,
  algoName,
}: {
  inputArray: number[];
  trigger: boolean;

  algoName: string;
}) {
  const [array, setArray] = useState<number[]>([...inputArray]);

  async function sleepSort(arr: number[], scale = 20) {
    const result: number[] = [];

    const promises = arr.map(async (num) => {
      await sleep(num * scale);
      result.push(num);
      setArray([...result]);
    });

    await Promise.all(promises);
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
      await sleepSort([...inputArray]);
    };
    start();
  }, [trigger]);

  return <Graph array={array} algoName={algoName} />;
}

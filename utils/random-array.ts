export default function generateRandomArray(
  length = 100,
  min = 1,
  max = 100,
): number[] {
  return Array.from(
    { length },
    () => Math.floor(Math.random() * (max - min + 1)) + min,
  );
}

import getColor from "@/utils/get-color";

export default function Graph({
  array,
  algoName,
}: {
  array: number[];
  algoName: string;
}) {
  return (
    <div
      className="relative rounded-2xl p-4 h-72 flex items-end
  bg-neutral-900
  shadow-[0_10px_40px_rgba(0,0,0,0.5)]
  hover:border-white/20
  transition"
    >
      <div className="absolute top-0 left-0 pointer-events-none text-lg font-semibold text-white/90 p-4">
        {algoName}
      </div>
      {array.map((num, index) => (
        <div
          className="w-2"
          style={{ height: num + "%", backgroundColor: getColor(num, 100) }}
          key={index}
        ></div>
      ))}
    </div>
  );
}

export default function getColor(value: number, max: number) {
  const gradient = [
    "#1E3A8A", // deep blue
    "#1D4ED8", // royal blue
    "#2563EB", // bright blue
    "#0EA5E9", // cyan
    "#22C55E", // green
    "#A3E635", // yellow-green
    "#FACC15", // yellow
    "#FB923C", // orange
    "#F97316", // deep orange
    "#DC2626", // red
  ];
  const index = Math.floor((value / max) * (gradient.length - 1));
  return gradient[index];
}

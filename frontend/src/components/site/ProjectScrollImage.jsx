import { motion, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";

export default function ProjectScrollImage({ image, title, index, count, progress }) {
  const start = index / count;
  const end = Math.min(1, start + 1 / count);
  const reveal = useTransform(progress, [start, end], [0, 100]);
  const clipPath = useTransform(reveal, (value) => `polygon(0% ${100 - value}%, 100% ${100 - value}%, 100% 100%, 0% 100%)`);
  const scale = useTransform(reveal, [0, 100], [1.2, 1]);
  const y = useTransform(reveal, [0, 100], ["18%", "0%"]);

  return <figure style={{ zIndex: index + 1 }} className="absolute left-1/2 top-1/2 h-[55%] w-[calc(100%_-_24px)] max-w-xl -translate-x-1/2 -translate-y-1/2">
    <motion.div style={{ clipPath, scale, y }} className="h-full w-full overflow-hidden rounded-[5px]">
      <Image src={image} alt="" className="h-full w-full" fittingType="fill" />
    </motion.div>
  </figure>;
}
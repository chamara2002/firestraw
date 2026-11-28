"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import type { FloatingIngredient, Product } from "@/data/products";
import { sizeOf } from "@/lib/imageSizes";

type Props = {
  product: Product;
  /** -0.5…0.5 pointer position (spring-smoothed) */
  mx: MotionValue<number>;
  my: MotionValue<number>;
  layer: "back" | "front";
  direction: number;
  /** hide ingredients floating above this y% (keeps headlines clear) */
  minY?: number;
};

const FRONT_DEPTH = 0.55;
/** where the cup sits inside the stage — ingredients burst out from here */
const CUP = { x: 50, y: 56 };

function Ingredient({
  item,
  index,
  mx,
  my,
  direction,
}: {
  item: FloatingIngredient;
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  direction: number;
}) {
  const reduce = useReducedMotion();
  const { w, h } = sizeOf(item.src);
  const aspect = h / w;

  // Pointer parallax — nearer items travel further
  const range = 26 + item.depth * 74;
  const px = useTransform(mx, (v) => v * range);
  const py = useTransform(my, (v) => v * range * 0.75);
  const prot = useTransform(mx, (v) => v * item.depth * 18);

  // Offsets (in % of the item's own box) from its resting place to the cup centre
  const toCupX = ((CUP.x - item.x) / item.w) * 100;
  const toCupY = (((CUP.y - item.y) * 1.04) / (item.w * aspect)) * 100;

  const blur = item.depth < 0.3 ? (0.3 - item.depth) * 9 : 0;
  const spins = item.depth < 0.3; // small far pieces tumble slowly all the way round
  const orbitX = 8 + item.depth * 16;
  const orbitY = 12 + item.depth * 22;
  const period = 6 + (1 - item.depth) * 5 + (index % 3) * 0.9;

  return (
    <motion.div className="absolute" style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.w}%`, x: px, y: py, rotate: prot }}>
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        initial={{
          opacity: 0,
          scale: 0.15,
          x: `${toCupX}%`,
          y: `${toCupY}%`,
          rotate: item.rot - 160 * direction,
          filter: `blur(${blur + 6}px)`,
        }}
        animate={{ opacity: 1, scale: 1, x: "0%", y: "0%", rotate: item.rot, filter: `blur(${blur}px)` }}
        exit={{
          opacity: 0,
          scale: 0.4,
          x: `${-toCupX * 0.7}%`,
          y: `${-toCupY * 0.7 - 30}%`,
          rotate: item.rot + 120 * direction,
          filter: `blur(${blur + 8}px)`,
          transition: { duration: 0.5, ease: [0.55, 0, 0.75, 0.2] },
        }}
        transition={{
          default: { type: "spring", stiffness: 70, damping: 11, mass: 0.9, delay: 0.18 + index * 0.07 },
          opacity: { duration: 0.35, delay: 0.18 + index * 0.07 },
          filter: { duration: 0.6, delay: 0.18 + index * 0.07 },
        }}
      >
        {/* elliptical orbit drift */}
        <motion.div
          animate={reduce ? undefined : { x: [0, orbitX, 0, -orbitX, 0], y: [0, -orbitY, 0, orbitY * 0.6, 0] }}
          transition={reduce ? undefined : { duration: period, repeat: Infinity, ease: "easeInOut", delay: index * 0.35 }}
        >
          {/* spin / wobble + gentle breathing */}
          <motion.div
            animate={
              reduce
                ? undefined
                : spins
                  ? { rotate: [0, 360 * (index % 2 ? 1 : -1)] }
                  : { rotate: [0, 10, -6, 0], scale: [1, 1.05 + item.depth * 0.04, 1] }
            }
            transition={
              reduce
                ? undefined
                : spins
                  ? { duration: 18 + index * 3, repeat: Infinity, ease: "linear" }
                  : { duration: period * 0.8, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }
            }
          >
            <Image
              src={item.src}
              alt=""
              width={w}
              height={h}
              sizes="(min-width: 1024px) 14vw, 24vw"
              className="h-auto w-full select-none"
              style={{
                transform: item.flip ? "scaleX(-1)" : undefined,
                filter: `drop-shadow(0 ${10 + item.depth * 22}px ${14 + item.depth * 16}px rgba(0,0,0,${0.18 + item.depth * 0.14}))`,
              }}
              draggable={false}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function FloatingIngredients({ product, mx, my, layer, direction, minY = 0 }: Props) {
  const items = product.ingredients
    .map((item, i) => ({ item, i }))
    .filter(({ item }) => item.y >= minY)
    .filter(({ item }) => (layer === "front" ? item.depth >= FRONT_DEPTH : item.depth < FRONT_DEPTH));

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <AnimatePresence>
        {items.map(({ item, i }) => (
          <Ingredient key={`${product.id}-${i}`} item={item} index={i} mx={mx} my={my} direction={direction} />
        ))}
      </AnimatePresence>
    </div>
  );
}

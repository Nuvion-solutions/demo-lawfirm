"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 847, suffix: "M+", prefix: "$", label: "Total Recovered" },
  { value: 4200, suffix: "+", prefix: "", label: "Cases Won" },
  { value: 98, suffix: "%", prefix: "", label: "Success Rate" },
  { value: 20, suffix: "", prefix: "", label: "Years Fighting for Illinois" },
];

function CountUp({ target, prefix, suffix }: { target: number; prefix: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export default function ResultsBar() {
  return (
    <section className="bg-[#1B4FD8] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center text-white lg:px-8"
            >
              <p
                className="text-3xl lg:text-4xl font-bold mb-1"
                style={{ fontFamily: "var(--font-playfair), serif", color: "#C49B2E" }}
              >
                <CountUp target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="text-sm font-medium text-white/80 uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

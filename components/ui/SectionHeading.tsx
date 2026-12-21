import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: Props) => (
  <div
    className={`${align === "center" ? "mx-auto text-center max-w-2xl" : "max-w-2xl"} ${className}`}
  >
    {eyebrow && (
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="eyebrow mb-3"
      >
        {eyebrow}
      </motion.p>
    )}
    <motion.h2
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ delay: 0.06 }}
      className="heading-lg text-ink"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: 0.12 }}
        className="mt-4 text-muted text-lg leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

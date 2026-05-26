"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface Tab {
  title: string;
  icon: LucideIcon;
  href?: string;
  type?: never;
}

interface Separator {
  type: "separator";
  title?: never;
  icon?: never;
  href?: never;
}

type TabItem = Tab | Separator;

interface ExpandableTabsProps {
  tabs: TabItem[];
  className?: string;
  activeColor?: string;
  onChange?: (index: number | null) => void;
}

const buttonVariants = {
  initial: {
    gap: 0,
    scale: 1,
  },
  animate: (isSelected: boolean) => ({
    gap: isSelected ? ".5rem" : 0,
    scale: isSelected ? 1 : 1, // Fixed scale
    transition: { duration: 0.3 },
  }),
  tap: { scale: 0.95 },
};

const spanVariants = {
  initial: { width: 0, opacity: 0, marginLeft: 0 },
  animate: { width: "auto", opacity: 1, marginLeft: ".25rem" },
  exit: { width: 0, opacity: 0, marginLeft: 0 },
};

const transition = { type: "spring", bounce: 0, duration: 0.4 } as const;

export function ExpandableTabs({
  tabs,
  className,
  activeColor = "text-primary",
  onChange,
}: ExpandableTabsProps) {
  const pathname = usePathname();
  
  const activeIndex = React.useMemo(() => {
    const index = tabs.findIndex((tab) => tab.type !== "separator" && tab.href === pathname);
    return index !== -1 ? index : null;
  }, [tabs, pathname]);

  const [selected, setSelected] = React.useState<number | null>(activeIndex);

  React.useEffect(() => {
    setSelected(activeIndex);
  }, [activeIndex]);

  const handleSelect = (index: number) => {
    setSelected(index);
    onChange?.(index);
  };

  const Separator = () => (
    <div className="mx-2 h-5 w-[1px] bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
  );

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-2xl border border-zinc-200 bg-white/80 p-1 shadow-sm backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/80",
        className
      )}
    >
      {tabs.map((tab, index) => {
        if (tab.type === "separator") {
          return <Separator key={`separator-${index}`} />;
        }

        const Icon = tab.icon;
        const isSelected = selected === index;
        
        const content = (
          <motion.div
            variants={buttonVariants}
            initial={false}
            animate="animate"
            whileTap="tap"
            custom={isSelected}
            className="flex items-center justify-center"
          >
            <Icon size={20} className="flex-shrink-0" />
            <AnimatePresence initial={false}>
              {isSelected && (
                <motion.span
                  variants={spanVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={transition}
                  className="overflow-hidden whitespace-nowrap text-sm font-bold tracking-tight"
                >
                  {tab.title}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        );

        const baseStyles = cn(
          "relative flex items-center rounded-xl px-4 py-2.5 transition-all duration-300 ease-out sm:px-3 sm:py-2",
          isSelected
            ? cn("bg-zinc-100 shadow-sm dark:bg-zinc-800", activeColor)
            : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-100"
        );

        if (tab.href) {
          return (
            <Link
              key={tab.title}
              href={tab.href}
              onClick={() => handleSelect(index)}
              className={baseStyles}
            >
              {content}
            </Link>
          );
        }

        return (
          <button
            key={tab.title}
            onClick={() => handleSelect(index)}
            className={baseStyles}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
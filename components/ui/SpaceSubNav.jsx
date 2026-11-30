"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SpaceSubNav({ space = "girls", items }) {
  const pathname = usePathname();
  const isGirls = space === "girls";

  return (
    <nav
      aria-label={isGirls ? "Navigasi Girls' Space" : "Navigasi Boys' Space"}
      className="w-full"
    >
      <div
        className={`flex items-center gap-1.5 bg-surface-card border-[1.5px] rounded-lg p-1.5 overflow-x-auto no-scrollbar ${
          isGirls ? "border-girls-plum" : "border-boys-navy"
        }`}
      >
        {items.map((item) => {
          const active = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          let activeStyle = "";
          if (active && isGirls) {
            activeStyle =
              "bg-girls-raspberry text-white shadow-[0_3px_0_0_#FF5FA2]";
          } else if (active && !isGirls) {
            activeStyle =
              "bg-boys-blue text-white shadow-[0_3px_0_0_#0B1B3F]";
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex-1 min-w-[82px] min-h-[42px] px-2.5 py-1.5 rounded flex items-center justify-center font-mono text-[11px] md:text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                active
                  ? activeStyle
                  : isGirls
                  ? "text-girls-plum hover:bg-girls-bg"
                  : "text-boys-navy hover:bg-boys-bg"
              }`}
            >
              <span>{isGirls ? item.label : `// ${item.label}`}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

interface UseInfiniteScrollOptions {
  initialItems?: number;
  itemsPerLoad?: number;
}

export function useInfiniteScroll<T>(
  items: T[],
  { initialItems = 12, itemsPerLoad = 12 }: UseInfiniteScrollOptions = {},
) {
  const [visibleCount, setVisibleCount] = useState(initialItems);

  const sentinelRef = useRef<HTMLDivElement>(null);

  // Identifica quando os resultados mudam
  const [previousItems, setPreviousItems] = useState(items);

  // Reinicia a quantidade visível durante a renderização
  if (previousItems !== items) {
    setPreviousItems(items);
    setVisibleCount(initialItems);
  }

  const hasMore = visibleCount < items.length;

  // Observa o elemento no final da listagem
  useEffect(() => {
    const element = sentinelRef.current;

    if (!element || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry.isIntersecting) {
          setVisibleCount((current) =>
            Math.min(current + itemsPerLoad, items.length),
          );
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasMore, items.length, itemsPerLoad]);

  return {
    visibleItems: items.slice(0, visibleCount),
    sentinelRef,
    hasMore,
  };
}

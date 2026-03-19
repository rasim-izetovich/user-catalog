import { useEffect, useRef } from "react";

type Props = {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
};

export const useInfiniteScroll = ({
  hasMore,
  loading,
  onLoadMore,
}: Props) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isFetchingRef = useRef(false); // 🔥 защита

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      entries => {
        const first = entries[0];

        if (
          first.isIntersecting &&
          hasMore &&
          !loading &&
          !isFetchingRef.current
        ) {
          isFetchingRef.current = true;
          onLoadMore();
        }
      },
      {
        rootMargin: "200px",
      }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [hasMore, loading, onLoadMore]);

  useEffect(() => {
    if (!loading) {
      isFetchingRef.current = false;
    }
  }, [loading]);

  return ref;
};
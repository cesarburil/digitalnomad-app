import { useEffect, useState } from "react";

export default function useDebounce<T>(value: T, delay = 500) {
  const [delayed, setDelayed] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayed(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return delayed;
}

import { useEffect } from "react";

const useInterval = (callback: () => void, delay: number | null) => {
  useEffect(() => {
    if (delay === null) return;
    const timer = setInterval(callback, delay);
    return () => clearInterval(timer);
  }, [callback, delay]);
};

export default useInterval;

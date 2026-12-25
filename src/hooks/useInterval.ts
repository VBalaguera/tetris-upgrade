import { useEffect } from "react";

const useInterval = (
  callback: () => void,
  delay: number | null,
  restartKey: number,
) => {
  useEffect(() => {
    if (delay === null) return;
    const timer = setInterval(callback, delay);
    return () => clearInterval(timer);
  }, [callback, delay, restartKey]);
};

export default useInterval;

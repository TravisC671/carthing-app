import { useEffect, useState } from "react";

type TimeData = {
  time: string;
  meridiem: "AM" | "PM";
};

const formatTime = (): TimeData => {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes();

  const meridiem: "AM" | "PM" = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  if (hours === 0) hours = 12;

  const padded = (num: number) => num.toString().padStart(2, "0");

  return {
    time: `${padded(hours)}:${padded(minutes)}`,
    meridiem,
  };
};

export const useTime = (refreshCycle = 1000): TimeData => {
  const [timeData, setTimeData] = useState<TimeData>(formatTime());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeData(formatTime());
    }, refreshCycle);

    return () => clearInterval(intervalId);
  }, [refreshCycle]);

  return timeData;
};
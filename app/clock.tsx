"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      setTime(
        new Date().toLocaleString("en-US", {
          dateStyle: "long",
          timeStyle: "medium",
          timeZone: "Europe/Berlin",
        })
      );
    }

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return <p className="h-8 text-base text-muted tabular-nums">{time && `${time} in Germany`}</p>;
}

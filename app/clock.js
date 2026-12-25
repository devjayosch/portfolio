"use client";
import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeStyle: "medium",
  timeZone: "Europe/Berlin",
});

export default function Clock() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <p className="clock">{now ? `${format.format(now)} in Germany` : "\u00a0"}</p>;
}

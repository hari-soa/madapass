"use client";

import { useEffect, useRef } from "react";
import { mountGame } from "../main.js";
import { registerWorker } from "../utils/register_worker.js";

export default function GameRoot() {
  const rootRef = useRef(null);

  useEffect(() => {
    const unmount = mountGame(rootRef.current);
    registerWorker();
    return unmount;
  }, []);

  return <div ref={rootRef} />;
}

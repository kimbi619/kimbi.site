'use client';

import { useSyncExternalStore } from 'react';

// Live local time for the nav ("14:32 WAT"). Renders "--:--" on the server.
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};

export default function Clock({ timeZone, label }: { timeZone: string; label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => new Date().toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }),
    () => '--:--',
  );
  return (
    <span className="clock" suppressHydrationWarning>
      {time} {label}
    </span>
  );
}

"use client";

import { MuxPlayer } from "@mux/mux-player-react";

export default function MuxPlayerClient() {
  const playbackId = process.env.NEXT_PUBLIC_MUX_PLAYBACK_ID;

  if (!playbackId) {
    return null;
  }

  return (
    <div className="mt-8 w-full max-w-xl">
      <MuxPlayer playbackId={playbackId} accentColor="#2563eb" />
    </div>
  );
}


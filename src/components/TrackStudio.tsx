/**
 * Hero visual — a window-chromed mock of BeatSolo turning a song
 * into a karaoke track: the separated parts and their status, plus
 * the key/lyrics readout a singer sees.
 */
export function TrackStudio() {
  return (
    <div
      className="relative overflow-hidden rounded-[14px] border bg-white"
      style={{
        borderColor: "var(--border)",
        boxShadow:
          "0 12px 32px rgba(20,24,29,0.10), 0 2px 6px rgba(20,24,29,0.04)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-1.5 border-b px-4 py-2.5"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--slate-200)" }} />
        <span
          className="ml-3 text-[11px] tracking-[-0.01em] text-fg3"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          app.beatsolo.com/t/tum-hi-ho
        </span>
      </div>

      {/* Body */}
      <div className="p-6 md:p-7">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]" style={{ color: "var(--teal-700)" }}>
          <span
            className="text-[14px] leading-none"
            style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "var(--accent-600)", letterSpacing: 0, textTransform: "none" }}
          >
            ♪
          </span>
          <span>BeatSolo</span>
          <span style={{ color: "var(--slate-200)" }}>·</span>
          <span>8s</span>
          <span style={{ color: "var(--slate-200)" }}>·</span>
          <span>karaoke ready</span>
        </div>

        <h3
          className="mb-3 text-[19px] leading-[1.3] tracking-[-0.01em]"
          style={{ fontFamily: "var(--font-sans)", fontWeight: 600, color: "var(--fg1)" }}
        >
          &ldquo;Tum Hi Ho&rdquo; is ready to sing.
        </h3>

        <p className="mb-5 text-[14px] leading-[1.55] text-fg2">
          BeatSolo lifted the vocals from the music, kept the original arrangement, and synced the
          lyrics line by line — dropped <span className="cite-chip">2 semitones</span> to fit your
          range.
        </p>

        {/* Stem rows */}
        <div
          className="space-y-2 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <StemRow n="01" title="Lead vocals" detail="Arijit Singh" status="removed" />
          <StemRow n="02" title="Music & beat" detail="full mix" status="kept" />
          <StemRow n="03" title="Synced lyrics" detail="Hindi" status="ready" />
        </div>
      </div>
    </div>
  );
}

function StemRow({
  n,
  title,
  detail,
  status,
}: {
  n: string;
  title: string;
  detail: string;
  status: "removed" | "kept" | "ready";
}) {
  const badge = {
    removed: {
      label: "Removed",
      color: "var(--accent-700)",
      bg: "var(--accent-50)",
      border: "rgba(96,34,201,0.25)",
    },
    kept: {
      label: "Kept",
      color: "#2F8F6F",
      bg: "#E6F2EC",
      border: "rgba(47,143,111,0.25)",
    },
    ready: {
      label: "Ready",
      color: "var(--teal-700)",
      bg: "var(--teal-50)",
      border: "rgba(78,132,135,0.25)",
    },
  }[status];
  return (
    <div className="flex items-center gap-3 py-1.5">
      <span
        className="text-[10px] tracking-[0.05em] text-fg4"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {n}
      </span>
      <span
        className="text-[14px] tracking-[-0.005em] text-fg1"
        style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}
      >
        {title}
      </span>
      <span
        className="text-[11px] text-fg3"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {detail}
      </span>
      <span
        className="ml-auto rounded-full border px-2 py-0.5 text-[10px] font-medium"
        style={{
          color: badge.color,
          background: badge.bg,
          borderColor: badge.border,
        }}
      >
        {badge.label}
      </span>
    </div>
  );
}

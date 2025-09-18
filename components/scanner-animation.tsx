"use client"

export function ScannerAnimation() {
  return (
    <div className="relative inline-block">
      <div className="relative">
        {/* Background blurred text */}
        <h1 className="text-6xl md:text-8xl font-bold text-foreground">
          <span className="text-foreground">Text</span>
          <span className="blur-[6px] opacity-50">Tract</span>
        </h1>

        {/* Clear text with animated reveal */}
        <h1 className="absolute inset-0 text-6xl md:text-8xl font-bold text-foreground">
          <span className="text-foreground">Text</span>
          <span className="inline-block scanner-reveal">Tract</span>
        </h1>
      </div>

      {/* Scanner cursor - perfectly synced with CSS animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="scanner-cursor absolute inset-y-0 w-0.5 bg-gradient-to-b from-transparent via-primary to-transparent opacity-90" />
        <div className="scanner-glow absolute inset-y-0 w-6 bg-gradient-to-r from-transparent via-primary/15 to-transparent blur-sm" />
      </div>

      {/* Scanning window frame */}
      <div className="absolute -inset-4 border-2 border-primary/30 rounded-lg">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary rounded-br-lg" />
      </div>

      <style jsx>{`
        @keyframes scanReveal {
          0% { clip-path: inset(0 100% 0 0); }
          50% { clip-path: inset(0 0% 0 0); }
          100% { clip-path: inset(0 100% 0 0); }
        }

        @keyframes scanCursor {
          0% { left: calc(50% - 12px); }
          50% { left: calc(50% + 50%); }
          100% { left: calc(50% - 12px); }
        }

        .scanner-reveal {
          animation: scanReveal 2.1s ease-in-out infinite;
        }

        .scanner-cursor {
          left: calc(50% - 12px);
          transform: translateX(-50%);
          animation: scanCursor 2.1s ease-in-out infinite;
        }

        .scanner-glow {
          left: calc(50% - 12px);
          transform: translateX(-50%);
          animation: scanCursor 2.1s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

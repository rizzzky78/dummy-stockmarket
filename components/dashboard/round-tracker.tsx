'use client';

interface RoundTrackerProps {
  round: number;
  totalRounds: number;
  timeRemaining: number;
  onRoundComplete?: () => void;
}

export function RoundTracker({
  round,
  totalRounds,
  timeRemaining,
  onRoundComplete,
}: RoundTrackerProps) {
  const seconds = Math.ceil(timeRemaining / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const progressPercent = ((totalRounds - round) / totalRounds) * 100;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-primary uppercase">Round {round}/{totalRounds}</h3>
        <div className="flex items-center gap-2 text-foreground">
          <span className="text-sm font-bold">⏱</span>
          <span className="text-lg font-bold tabular-nums">
            {minutes}:{remainingSeconds.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden mb-4">
        <div
          className="bg-primary h-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Round Indicators */}
      <div className="flex gap-1 justify-between text-xs">
        {Array.from({ length: totalRounds }).map((_, i) => (
          <div
            key={i + 1}
            className={`h-2 flex-1 rounded-full transition-all ${
              i + 1 < round
                ? 'bg-primary'
                : i + 1 === round
                ? 'bg-yellow-500 ring-2 ring-offset-1 ring-yellow-500'
                : 'bg-muted'
            }`}
          />
        ))}
      </div>

      {/* Status Text */}
      <div className="mt-4 text-xs text-muted-foreground text-center">
        {seconds < 30 && seconds > 0 && (
          <span className="text-red-600 font-semibold">⚠️ Decision needed within {seconds}s</span>
        )}
        {seconds <= 0 && (
          <span className="text-green-600 font-semibold">✓ Round complete</span>
        )}
      </div>
    </div>
  );
}

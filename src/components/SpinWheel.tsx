import { useEffect, useMemo, useRef, useState } from "react";
import type { PrizeSegment, SoundControls } from "../types";

interface SpinWheelProps {
  prizes: PrizeSegment[];
  sounds: SoundControls;
  onResult: (prize: PrizeSegment) => void;
}

const SEGMENT_COLORS = ["#FF7606", "#FFDC49", "#2F1A1B"];
const SVG_SIZE = 420;
const CENTER = SVG_SIZE / 2;
const RADIUS = 195;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function describeArcSlice(startAngle: number, endAngle: number) {
  const start = polarToCartesian(CENTER, CENTER, RADIUS, endAngle);
  const end = polarToCartesian(CENTER, CENTER, RADIUS, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${CENTER} ${CENTER}`,
    `L ${start.x} ${start.y}`,
    `A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

function splitLabel(label: string) {
  const words = label.split(" ");
  if (words.length === 1 || label.length < 12) return [label];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export default function SpinWheel({
  prizes,
  sounds,
  onResult,
}: SpinWheelProps) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const segmentAngle = 360 / prizes.length;

  const segments = useMemo(() => {
    return prizes.map((prize, index) => {
      const startAngle = index * segmentAngle;
      const endAngle = startAngle + segmentAngle;
      const midAngle = startAngle + segmentAngle / 2;
      const labelPosition = polarToCartesian(
        CENTER,
        CENTER,
        RADIUS * 0.78,
        midAngle,
      );
      const lines = splitLabel(prize.label);

      return {
        ...prize,
        index,
        fill: SEGMENT_COLORS[index % SEGMENT_COLORS.length],
        path: describeArcSlice(startAngle, endAngle),
        textX: labelPosition.x,
        textY: labelPosition.y,
        lines,
      };
    });
  }, [prizes, segmentAngle]);

  const handleSpin = () => {
    if (isSpinning) return;

    sounds.initAudio();

    const winnerIndex = Math.floor(Math.random() * prizes.length);
    const spins = 5 + Math.floor(Math.random() * 3);
    const currentSpins = Math.floor(rotation / 360);
    const targetAngle =
      (currentSpins + spins) * 360 +
      (360 - winnerIndex * segmentAngle - segmentAngle / 2);

    setIsSpinning(true);
    sounds.startSpinTick();
    setRotation(targetAngle);

    timeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      sounds.stopSpinTick();
      sounds.playWin();
      onResult(prizes[winnerIndex]);
    }, 5200);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="wheel-wrap">
      <div className="wheel-stage">
        <div className="wheel-pointer" />

        <div className="wheel-frame">
          <svg viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`} className="wheel-svg">
            <g
              style={{
                transform: `rotate(${rotation}deg)`,
                transformOrigin: `${CENTER}px ${CENTER}px`,
                transition: isSpinning
                  ? "transform 5.2s cubic-bezier(0.12, 0.8, 0.18, 1)"
                  : "none",
              }}
            >
              {segments.map((segment) => (
                <g key={segment.id}>
                  <path
                    d={segment.path}
                    fill={segment.fill}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                  />
                  <text
                    x={segment.textX}
                    y={segment.textY}
                    fill={segment.fill === "#FFDC49" ? "#000000" : "#FFFFFF"}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="15"
                    fontWeight="800"
                  >
                    {segment.lines.map((line, i) => (
                      <tspan
                        key={`${segment.id}-${i}`}
                        x={segment.textX}
                        dy={i === 0 ? 0 : 18}
                      >
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              ))}

              <circle cx={CENTER} cy={CENTER} r="42" fill="#FFFFFF" />
              <circle cx={CENTER} cy={CENTER} r="26" fill="#FF7606" />
            </g>
          </svg>
        </div>
      </div>

      <button
        type="button"
        className="spin-button"
        onClick={handleSpin}
        disabled={isSpinning}
      >
        {isSpinning ? "SPINNING..." : "SPIN"}
      </button>
    </div>
  );
}

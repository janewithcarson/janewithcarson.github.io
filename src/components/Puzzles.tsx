"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown, Sparkles, BookOpen, HelpCircle, Check, RotateCcw } from "lucide-react";
import { PuzzleConfig } from "@/data/story";
import { audioEngine } from "@/lib/audio";

interface PuzzleProps {
  puzzle: PuzzleConfig;
  onSolve: () => void;
}

export function PuzzleCard({ puzzle, onSolve }: PuzzleProps) {
  const [hintIdx, setHintIdx] = useState<number>(-1);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const revealHint = () => {
    audioEngine.playTick();
    setHintIdx((prev) => Math.min(prev + 1, puzzle.hints.length - 1));
  };

  return (
    <div className="mt-3 rounded-2xl border border-stella-300/30 bg-abyss-900/90 p-4 shadow-xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <div className="text-xs font-medium tracking-wider text-stella-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            {puzzle.title}
          </div>
          <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 border border-teal-400/25 px-2.5 py-0.5 text-[11px] text-teal-200">
            <BookOpen className="w-3 h-3" />
            {puzzle.bookLocation}
          </div>
        </div>
        <button
          type="button"
          onClick={revealHint}
          className="shrink-0 inline-flex items-center gap-1 rounded-full border border-stella-300/30 bg-stella-500/15 px-2.5 py-1 text-xs text-stella-200 hover:bg-stella-500/25 active:scale-95 transition"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          {hintIdx < 0 ? "向星黛露求助" : hintIdx < puzzle.hints.length - 1 ? `再提示 (${hintIdx + 1}/${puzzle.hints.length})` : "已显示全部提示"}
        </button>
      </div>

      <p className="text-sm text-slate-200 leading-relaxed mb-3">{puzzle.prompt}</p>

      {puzzle.kind === "text" && (
        <TextPuzzleBody
          answers={puzzle.answers || []}
          placeholder={puzzle.placeholder}
          onSuccess={() => {
            setErrorMsg("");
            onSolve();
          }}
          onWrong={(msg) => setErrorMsg(msg)}
        />
      )}

      {puzzle.kind === "dial" && (
        <DialLockBody
          target={puzzle.answers?.[0] || "8419"}
          onSuccess={() => {
            setErrorMsg("");
            onSolve();
          }}
          onWrong={(msg) => setErrorMsg(msg)}
        />
      )}

      {puzzle.kind === "constellation" && (
        <ConstellationBody
          onSuccess={() => {
            setErrorMsg("");
            onSolve();
          }}
          onWrong={(msg) => setErrorMsg(msg)}
        />
      )}

      {puzzle.kind === "clock" && (
        <ClockPuzzleBody
          onSuccess={() => {
            setErrorMsg("");
            onSolve();
          }}
          onWrong={(msg) => setErrorMsg(msg)}
        />
      )}

      {errorMsg && (
        <div className="mt-2.5 rounded-xl bg-lina-500/15 border border-lina-400/30 px-3 py-2 text-xs text-lina-200">
          {errorMsg}
        </div>
      )}

      {hintIdx >= 0 && (
        <div className="mt-3 space-y-1.5 rounded-xl bg-stella-500/10 border border-stella-300/20 p-3">
          {puzzle.hints.slice(0, hintIdx + 1).map((h, i) => (
            <div key={i} className="text-xs text-stella-100 leading-relaxed flex gap-2">
              <span className="text-amber-300 shrink-0">✦</span>
              <span>{h}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TextPuzzleBody({
  answers,
  placeholder,
  onSuccess,
  onWrong,
}: {
  answers: string[];
  placeholder?: string;
  onSuccess: () => void;
  onWrong: (msg: string) => void;
}) {
  const [val, setVal] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = val.trim().toLowerCase().replace(/[《》『』「」"'。.\s]/g, "");
    const ok = answers.some((a) => a.toLowerCase().replace(/\s/g, "") === cleaned);
    if (ok) {
      audioEngine.playSuccess();
      onSuccess();
    } else {
      audioEngine.playError();
      onWrong("星盘轻轻晃了一下，似乎还差一点点~ 再对照书里看看，或者点右上角问问星黛露吧！");
    }
  };

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        type="text"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder={placeholder || "输入你的答案…"}
        className="flex-1 rounded-xl border border-white/15 bg-abyss-950/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-stella-400 focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-xl bg-gradient-to-r from-stella-500 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg hover:opacity-95 active:scale-95 transition"
      >
        验证
      </button>
    </form>
  );
}

function DialLockBody({
  target,
  onSuccess,
  onWrong,
}: {
  target: string;
  onSuccess: () => void;
  onWrong: (msg: string) => void;
}) {
  const [digits, setDigits] = useState([0, 0, 0, 0]);

  const stepDigit = (idx: number, delta: number) => {
    audioEngine.playDialClick();
    setDigits((prev) => prev.map((d, i) => (i === idx ? (d + delta + 10) % 10 : d)));
  };

  const check = () => {
    if (digits.join("") === target) {
      audioEngine.playSuccess();
      onSuccess();
    } else {
      audioEngine.playError();
      onWrong("黄铜齿轮卡住了，再核对一下书号 978-7-5502-[????]-7 里的那四位数字吧！");
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2.5">
        {digits.map((d, idx) => (
          <div key={idx} className="flex flex-col items-center rounded-xl border border-amber-400/30 bg-abyss-950/95 px-2.5 py-1.5 shadow-inner">
            <button
              type="button"
              onClick={() => stepDigit(idx, 1)}
              className="p-1 text-amber-300/80 hover:text-amber-200 active:scale-90"
              aria-label={`第${idx + 1}位加一`}
            >
              <ChevronUp className="w-5 h-5" />
            </button>
            <div className="w-8 text-center font-mono text-2xl font-bold text-amber-200 select-none">
              {d}
            </div>
            <button
              type="button"
              onClick={() => stepDigit(idx, -1)}
              className="p-1 text-amber-300/80 hover:text-amber-200 active:scale-90"
              aria-label={`第${idx + 1}位减一`}
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={check}
        className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-rose-400 py-2.5 text-sm font-medium text-slate-950 shadow-lg hover:opacity-95 active:scale-95 transition"
      >
        转动星盘解锁风索
      </button>
    </div>
  );
}

const STARS = [
  { id: 1, x: 42, y: 54 },
  { id: 2, x: 102, y: 92 },
  { id: 3, x: 162, y: 58 },
  { id: 4, x: 218, y: 96 },
  { id: 5, x: 274, y: 42 },
];

function ConstellationBody({
  onSuccess,
  onWrong,
}: {
  onSuccess: () => void;
  onWrong: (msg: string) => void;
}) {
  const [connected, setConnected] = useState<number[]>([]);

  const handleTap = (id: number) => {
    const expected = connected.length + 1;
    if (connected.includes(id)) return;
    if (id === expected) {
      audioEngine.playStarNote(id - 1);
      const next = [...connected, id];
      setConnected(next);
      if (next.length === STARS.length) {
        setTimeout(() => {
          audioEngine.playSuccess();
          onSuccess();
        }, 420);
      }
    } else {
      audioEngine.playError();
      onWrong(`这颗星还没有共振哦！请先点亮第 ${expected} 号星星~`);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="relative overflow-hidden rounded-xl border border-stella-300/25 bg-abyss-950/95">
        <svg viewBox="0 0 320 140" className="w-full h-36 select-none">
          <defs>
            <radialGradient id="skyGlow" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#312e81" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#090d1a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="140" fill="url(#skyGlow)" />
          {/* Background micro stars */}
          <circle cx="24" cy="24" r="1" fill="#cbd5e1" opacity="0.5" />
          <circle cx="88" cy="26" r="1.2" fill="#e2e8f0" opacity="0.4" />
          <circle cx="144" cy="116" r="1" fill="#bae6fd" opacity="0.5" />
          <circle cx="256" cy="114" r="1.3" fill="#e9d5ff" opacity="0.45" />
          <circle cx="298" cy="84" r="1" fill="#fef08a" opacity="0.5" />

          {/* Connected lines */}
          {connected.map((starId, idx) => {
            if (idx === 0) return null;
            const a = STARS[connected[idx - 1] - 1];
            const b = STARS[starId - 1];
            return (
              <line
                key={`${a.id}-${b.id}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#fde68a"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.85"
              />
            );
          })}

          {/* Interactive 5 stars */}
          {STARS.map((s) => {
            const active = connected.includes(s.id);
            const isNext = s.id === connected.length + 1;
            return (
              <g key={s.id} onClick={() => handleTap(s.id)} className="cursor-pointer">
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={active ? 16 : 18}
                  fill={active ? "rgba(253, 230, 138, 0.22)" : isNext ? "rgba(180, 136, 255, 0.2)" : "rgba(255,255,255,0.04)"}
                />
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={active ? 7.5 : 6}
                  fill={active ? "#fef08a" : "#e9d5ff"}
                  stroke={active ? "#f59e0b" : "#a78bfa"}
                  strokeWidth="1.5"
                />
                <text
                  x={s.x}
                  y={s.y - 13}
                  textAnchor="middle"
                  fontSize="11"
                  fill={active ? "#fde68a" : "#cbd5e1"}
                  fontWeight="600"
                >
                  {s.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>已连接：{connected.length} / 5 颗星辰</span>
        <button
          type="button"
          onClick={() => setConnected([])}
          className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
        >
          <RotateCcw className="w-3 h-3" /> 重连
        </button>
      </div>
    </div>
  );
}

function ClockPuzzleBody({
  onSuccess,
  onWrong,
}: {
  onSuccess: () => void;
  onWrong: (msg: string) => void;
}) {
  const [hour, setHour] = useState(5); // Starts at 5 o'clock dusk

  const rotateBy = (delta: number) => {
    audioEngine.playDialClick();
    setHour((h) => ((h - 1 + delta + 12) % 12) + 1);
  };

  const confirm = () => {
    if (hour === 12) {
      audioEngine.playSuccess();
      onSuccess();
    } else {
      audioEngine.playError();
      onWrong(`现在指针停在 ${hour}:00，还不是封底所说的「永昼正午」哦~`);
    }
  };

  const angleDeg = (hour % 12) * 30;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 160 160" className="w-36 h-36">
        <circle cx="80" cy="80" r="66" fill="#09111f" stroke="#fbbf24" strokeWidth="2.2" strokeOpacity="0.65" />
        <circle cx="80" cy="80" r="56" fill="none" stroke="#38bdf8" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.45" />
        {[12, 3, 6, 9].map((num) => {
          const rad = ((num % 12) * 30 - 90) * (Math.PI / 180);
          const tx = 80 + Math.cos(rad) * 46;
          const ty = 80 + Math.sin(rad) * 46 + 4;
          return (
            <text
              key={num}
              x={tx}
              y={ty}
              textAnchor="middle"
              fontSize="11"
              fill={num === 12 ? "#fde68a" : "#94a3b8"}
              fontWeight={num === 12 ? "700" : "400"}
            >
              {num}
            </text>
          );
        })}
        <g transform={`rotate(${angleDeg} 80 80)`}>
          <line x1="80" y1="86" x2="80" y2="34" stroke="#fde68a" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="80,28 76,38 84,38" fill="#fde68a" />
        </g>
        <circle cx="80" cy="80" r="4.5" fill="#f59e0b" />
      </svg>

      <div className="flex items-center gap-2 w-full">
        <button
          type="button"
          onClick={() => rotateBy(-1)}
          className="flex-1 rounded-xl border border-white/15 bg-abyss-950 py-2 text-xs text-slate-200 hover:bg-white/5 active:scale-95 transition"
        >
          ↺ 逆时针拨动
        </button>
        <button
          type="button"
          onClick={() => rotateBy(1)}
          className="flex-1 rounded-xl border border-white/15 bg-abyss-950 py-2 text-xs text-slate-200 hover:bg-white/5 active:scale-95 transition"
        >
          顺时针拨动 ↻
        </button>
      </div>
      <button
        type="button"
        onClick={confirm}
        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-teal-400 py-2.5 text-sm font-medium text-slate-950 shadow-lg hover:opacity-95 active:scale-95 transition"
      >
        <Check className="w-4 h-4" />
        锁定当前刻度（{hour}:00）
      </button>
    </div>
  );
}

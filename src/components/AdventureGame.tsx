"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, Headphones, Volume2, VolumeX, Sparkles, ArrowRight, Heart, RotateCcw, Award } from "lucide-react";
import { STORY_NODES, StoryNode } from "@/data/story";
import { StellaPortrait, LinaBellPortrait, CarsonPortrait } from "@/components/Characters";
import { PuzzleCard } from "@/components/Puzzles";
import { audioEngine } from "@/lib/audio";

interface ClueItem {
  id: string;
  title: string;
  detail: string;
}

const SAVE_KEY = "k_mountain_adventure_save_v1";

export default function AdventureGame() {
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [nodeId, setNodeId] = useState<string>("p0_1");
  const [clues, setClues] = useState<ClueItem[]>([]);
  const [showNotebook, setShowNotebook] = useState(false);
  const [pendingReply, setPendingReply] = useState<{
    speaker: "stella" | "linabell" | "carson" | "jane" | "narrator";
    speakerName: string;
    mood?: string;
    text: string;
    nextId: string;
  } | null>(null);
  const [acceptedVow, setAcceptedVow] = useState(false);
  const [startTime] = useState<number>(() => Date.now());
  const [elapsedMinutes, setElapsedMinutes] = useState<number>(12);

  // Restore progress if user refreshes mid-adventure
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.nodeId && STORY_NODES[saved.nodeId]) {
          setNodeId(saved.nodeId);
        }
        if (Array.isArray(saved.clues)) {
          setClues(saved.clues);
        }
        if (saved.acceptedVow) {
          setAcceptedVow(true);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ nodeId, clues, acceptedVow }));
    } catch {
      // ignore
    }
  }, [nodeId, clues, acceptedVow]);

  const currentNode: StoryNode = STORY_NODES[nodeId] || STORY_NODES.p0_1;

  useEffect(() => {
    if (started) {
      audioEngine.setMood(currentNode.mood);
    }
  }, [started, currentNode.mood]);

  const handleStart = () => {
    audioEngine.unlockAndStart(currentNode.mood);
    setStarted(true);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    audioEngine.setMuted(next);
  };

  const goToNode = (next: string) => {
    audioEngine.playTick();
    setPendingReply(null);
    setNodeId(next);
  };

  const handleSolvePuzzle = () => {
    const p = currentNode.puzzle;
    if (!p) return;
    setClues((prev) => {
      if (prev.some((c) => c.id === p.clueUnlocked.id)) return prev;
      return [...prev, p.clueUnlocked];
    });
    setNodeId(p.nextId);
  };

  const handleReset = () => {
    audioEngine.playTick();
    localStorage.removeItem(SAVE_KEY);
    setClues([]);
    setPendingReply(null);
    setAcceptedVow(false);
    setNodeId("p0_1");
  };

  const activeSpeaker = pendingReply ? pendingReply.speaker : currentNode.speaker;
  const activeSpeakerName = pendingReply ? pendingReply.speakerName : currentNode.speakerName;
  const activeText = pendingReply ? pendingReply.text : currentNode.text;

  // ================= INTRO / HEADPHONE PROMPT SCREEN =================
  if (!started) {
    const hasSavedProgress = nodeId !== "p0_1" || clues.length > 0;
    return (
      <main className="relative min-h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#09111e] via-[#112036] to-[#123338] flex flex-col items-center justify-center px-5 py-8">
        <StarryBackdrop />
        <div className="relative z-10 w-full max-w-md rounded-3xl border border-stella-300/25 bg-abyss-900/75 p-7 text-center shadow-2xl backdrop-blur-xl">
          <div className="mx-auto mb-3 flex justify-center animate-float-slow">
            <StellaPortrait mood="excited" className="w-32 h-32" />
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-stella-300/30 bg-stella-500/15 px-3 py-1 text-xs text-stella-200 mb-4">
            <Headphones className="w-3.5 h-3.5" />
            <span>《看山的人》书影联动文字冒险</span>
          </div>
          <h1 className="serif-book text-2xl font-semibold tracking-wider text-white mb-2">
            星夜营救 · 看山的人
          </h1>
          <p className="text-xs tracking-widest text-cyan-200/80 italic mb-5">
            Crosser of Time&apos;s Mountain
          </p>
          <p className="text-sm text-slate-200 leading-relaxed mb-6 rounded-2xl bg-white/5 border border-white/10 p-4">
            “嗨祝祝，这场冒险要花 <span className="text-amber-300 font-semibold">10–20 分钟</span> 哦，请准备好手边的《看山的人》，带上你的耳机我们出发吧~”
          </p>

          <button
            type="button"
            onClick={handleStart}
            className="w-full rounded-2xl bg-gradient-to-r from-stella-500 via-purple-500 to-cyan-500 py-3.5 text-base font-medium text-white shadow-lg animate-pulse-glow hover:opacity-95 active:scale-95 transition flex items-center justify-center gap-2"
          >
            <Headphones className="w-5 h-5" />
            <span>{hasSavedProgress ? "继续上次的冒险" : "戴上耳机 · 开启冒险"}</span>
          </button>

          {hasSavedProgress && (
            <button
              type="button"
              onClick={() => {
                handleReset();
                audioEngine.unlockAndStart("stella");
                setStarted(true);
              }}
              className="mt-3 text-xs text-slate-400 hover:text-slate-200 underline underline-offset-4"
            >
              从头开始新的冒险
            </button>
          )}
        </div>
      </main>
    );
  }

  const progressPct = Math.round((currentNode.act / 5) * 100);

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#09111e] via-[#122036] to-[#133338] flex flex-col items-center">
      <StarryBackdrop />

      {/* Top HUD Bar */}
      <header className="relative z-20 w-full max-w-md px-4 pt-3 pb-2">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-abyss-900/80 px-3.5 py-2 backdrop-blur-md">
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-cyan-200/90 truncate">
              {currentNode.altitudeLabel}
            </div>
            <div className="mt-1 h-1.5 w-36 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-stella-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.max(10, progressPct)}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                audioEngine.playTick();
                setShowNotebook((s) => !s);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-teal-400/30 bg-teal-500/15 px-2.5 py-1.5 text-xs text-teal-100 hover:bg-teal-500/25 active:scale-95 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>手账 ({clues.length}/5)</span>
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="rounded-xl border border-white/15 bg-white/5 p-1.5 text-slate-200 hover:bg-white/10 active:scale-95 transition"
              aria-label={muted ? "取消静音" : "静音"}
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-stella-300" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Stage */}
      <section className="relative z-10 flex-1 w-full max-w-md px-4 pb-6 pt-2 flex flex-col justify-between">
        {/* Character Visual Stage */}
        <div className="flex-1 flex flex-col items-center justify-center py-3">
          {activeSpeaker === "stella" && (
            <div className="animate-float-slow flex flex-col items-center">
              <StellaPortrait mood={(currentNode.portraitMood as "happy" | "worried" | "excited") || "happy"} className="w-40 h-40" />
            </div>
          )}
          {activeSpeaker === "linabell" && (
            <div className="animate-float-slow flex flex-col items-center">
              <LinaBellPortrait mood={(currentNode.portraitMood as "playful" | "smug" | "surprised") || "playful"} className="w-40 h-40" />
            </div>
          )}
          {activeSpeaker === "carson" && (
            <div className="animate-float-slow flex flex-col items-center">
              <CarsonPortrait className="w-40 h-40" />
            </div>
          )}
          {activeSpeaker === "narrator" && (
            <div className="flex flex-col items-center opacity-90 my-2">
              <MountainSilhouetteArt />
            </div>
          )}
        </div>

        {/* Story / Dialogue / Puzzle Card */}
        <div className="w-full rounded-3xl border border-white/15 bg-abyss-900/88 p-5 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between mb-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium ${
                activeSpeaker === "stella"
                  ? "bg-stella-500/20 text-stella-200 border border-stella-300/30"
                  : activeSpeaker === "linabell"
                  ? "bg-lina-500/20 text-lina-200 border border-lina-400/30"
                  : activeSpeaker === "carson"
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/30"
                  : "bg-slate-700/60 text-slate-200 border border-white/10"
              }`}
            >
              <Sparkles className="w-3 h-3" />
              {activeSpeakerName}
            </span>
            <span className="text-[11px] text-slate-400">
              第 {Math.max(1, currentNode.act)} / 5 幕
            </span>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-100 whitespace-pre-line">
            {activeText}
          </p>

          {!pendingReply && currentNode.subtext && (
            <p className="mt-2 text-xs text-slate-400 italic">{currentNode.subtext}</p>
          )}

          {/* Pending Choice Reply Continue */}
          {pendingReply && (
            <button
              type="button"
              onClick={() => goToNode(pendingReply.nextId)}
              className="mt-4 w-full rounded-2xl bg-white/10 border border-white/15 py-2.5 text-sm font-medium text-white hover:bg-white/15 active:scale-95 transition flex items-center justify-center gap-1.5"
            >
              <span>继续前进</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {/* Simple Next Button */}
          {!pendingReply && currentNode.nextId && !currentNode.puzzle && !currentNode.choices && (
            <button
              type="button"
              onClick={() => goToNode(currentNode.nextId!)}
              className="mt-4 w-full rounded-2xl bg-gradient-to-r from-stella-500/90 to-cyan-500/90 py-2.5 text-sm font-medium text-white shadow-md hover:opacity-95 active:scale-95 transition flex items-center justify-center gap-1.5"
            >
              <span>继续</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {/* Choices */}
          {!pendingReply && currentNode.choices && (
            <div className="mt-4 space-y-2">
              {currentNode.choices.map((ch, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    audioEngine.playTick();
                    if (ch.reply) {
                      setPendingReply({
                        speaker: ch.reply.speaker,
                        speakerName: ch.reply.speakerName,
                        mood: ch.reply.mood,
                        text: ch.reply.text,
                        nextId: ch.nextId,
                      });
                    } else {
                      goToNode(ch.nextId);
                    }
                  }}
                  className="w-full text-left rounded-2xl border border-stella-300/30 bg-stella-500/10 px-4 py-3 text-sm text-stella-100 hover:bg-stella-500/20 active:scale-[0.99] transition flex items-center justify-between gap-2"
                >
                  <span>{ch.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-stella-300" />
                </button>
              ))}
            </div>
          )}

          {/* Interactive Book Clue Puzzle */}
          {!pendingReply && currentNode.puzzle && (
            <PuzzleCard key={currentNode.puzzle.id} puzzle={currentNode.puzzle} onSolve={handleSolvePuzzle} />
          )}

          {/* Finale Action */}
          {currentNode.isFinale && !acceptedVow && (
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playSuccess();
                  const mins = Math.max(1, Math.round((Date.now() - startTime) / 60000));
                  setElapsedMinutes(mins);
                  setAcceptedVow(true);
                }}
                className="w-full rounded-2xl bg-gradient-to-r from-rose-400 via-pink-500 to-stella-500 py-3.5 text-base font-semibold text-white shadow-xl animate-pulse-glow active:scale-95 transition flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>我愿意！拉钩盖章~</span>
              </button>
            </div>
          )}

          {/* Keepsake Completion Certificate */}
          {currentNode.isFinale && acceptedVow && (
            <div className="mt-4 rounded-2xl border border-amber-300/40 bg-gradient-to-br from-amber-500/15 via-rose-500/10 to-stella-500/15 p-4 text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 text-amber-200 text-xs font-semibold tracking-wider">
                <Award className="w-4 h-4" />
                <span>营救成功 · 星夜纪念通行证</span>
              </div>
              <div className="serif-book text-lg text-white font-medium">
                To my love, Jane ✦ Carson
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                已解救被玲娜贝儿藏在白昼山峰顶的 K · 收集书本线索 {clues.length} 枚 · 本次冒险约 {elapsedMinutes} 分钟
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-slate-200 hover:bg-white/20"
                >
                  <RotateCcw className="w-3 h-3" /> 重温冒险
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Clue Notebook Drawer */}
      {showNotebook && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowNotebook(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-teal-400/30 bg-abyss-900 p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-teal-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-300" />
                星黛露的线索手账
              </h2>
              <button
                type="button"
                onClick={() => setShowNotebook(false)}
                className="text-xs text-slate-400 hover:text-white px-2 py-1"
              >
                关闭
              </button>
            </div>
            {clues.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">
                手账还是空白的哦，快从《看山的人》里找出第一条线索吧~
              </p>
            ) : (
              <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {clues.map((c) => (
                  <div key={c.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <div className="text-xs font-medium text-amber-200">{c.title}</div>
                    <div className="text-xs text-slate-300 mt-1 leading-relaxed">{c.detail}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function StarryBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-stella-500/15 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-teal-950/60 to-transparent" />
      {[
        "top-[8%] left-[14%]",
        "top-[14%] right-[18%]",
        "top-[24%] left-[72%]",
        "top-[36%] left-[12%]",
        "top-[46%] right-[10%]",
        "top-[62%] left-[20%]",
      ].map((pos, i) => (
        <span
          key={i}
          className={`absolute ${pos} text-amber-200/70 text-[10px] animate-twinkle`}
          style={{ animationDelay: `${i * 0.5}s` }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

function MountainSilhouetteArt() {
  return (
    <svg viewBox="0 0 240 120" className="w-56 h-28 opacity-85">
      <defs>
        <linearGradient id="mtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      {/* Inverted city outline at top */}
      <g opacity="0.45" fill="#7dd3fc">
        <rect x="64" y="4" width="12" height="18" />
        <rect x="80" y="2" width="18" height="24" />
        <rect x="102" y="6" width="14" height="16" />
        <rect x="122" y="3" width="22" height="22" />
        <rect x="148" y="5" width="16" height="17" />
      </g>
      {/* Mist line */}
      <ellipse cx="120" cy="40" rx="84" ry="8" fill="#e0f2fe" opacity="0.25" />
      {/* White-Day Mountain peak */}
      <polygon points="46,112 120,44 194,112" fill="url(#mtGrad)" />
      {/* Rainbow halo arc */}
      <path d="M56,112 Q120,82 184,112" fill="none" stroke="#fda4af" strokeWidth="2" opacity="0.45" />
      <path d="M62,112 Q120,86 178,112" fill="none" stroke="#a7f3d0" strokeWidth="2" opacity="0.4" />
    </svg>
  );
}

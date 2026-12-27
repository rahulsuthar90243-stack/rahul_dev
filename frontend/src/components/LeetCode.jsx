import { useEffect, useState } from "react";
import TiltCard from "./TiltCard";
import { API_ENDPOINTS } from "../config/api";

const toNumber = (value) =>
  value == null || value === ""
    ? null
    : Number.isFinite(Number(value))
      ? Number(value)
      : null;

const DIFFICULTY_META = {
  Easy: { color: "#6366f1", textClass: "text-indigo-400" },
  Medium: { color: "#10b981", textClass: "text-emerald-400" },
  Hard: { color: "#f59e0b", textClass: "text-amber-400" },
};

const DEFAULT_FOCUS_AREAS = [
  "Arrays & Hashing",
  "Two Pointers",
  "Trees & Graphs",
  "Dynamic Programming",
];

function normaliseProfile(profile = {}, fallbackUsername = "") {
  const difficultyList = Array.isArray(profile.difficulties) ? profile.difficulties : [];
  const findDifficulty = (name) =>
    difficultyList.find((d) => d?.name?.toLowerCase() === name.toLowerCase()) ?? {};

  const easy = profile.easy ?? profile.easySolved ?? profile.difficulties?.easy ?? findDifficulty("Easy");
  const medium = profile.medium ?? profile.mediumSolved ?? profile.difficulties?.medium ?? findDifficulty("Medium");
  const hard = profile.hard ?? profile.hardSolved ?? profile.difficulties?.hard ?? findDifficulty("Hard");

  const makeDifficulty = (name, value) => ({
    name,
    solved: toNumber(value?.solved ?? value?.count ?? value) ?? 0,
    total: toNumber(value?.total) ?? 0,
    ...DIFFICULTY_META[name],
  });

  return {
    username: profile.username || fallbackUsername,
    solved: toNumber(profile.solved ?? profile.totalSolved ?? profile.submitStats?.acSubmissionNum?.[0]?.count),
    total: toNumber(profile.total ?? profile.totalQuestions),
    rank: toNumber(profile.rank ?? profile.ranking ?? profile.profile?.ranking),
    badges: toNumber(profile.badges ?? profile.badgeCount ?? profile.badgesCount),
    reputation: toNumber(profile.reputation ?? profile.profile?.reputation),
    difficulties: [
      makeDifficulty("Easy", easy),
      makeDifficulty("Medium", medium),
      makeDifficulty("Hard", hard),
    ],
  };
}

/**
 * A LeetCode profile card that reads data from the local GraphQL proxy.
 * Keep LeetCode requests in the backend, never in this component.
 */
export default function LeetCode({
  username = import.meta.env.VITE_LEETCODE_USERNAME,
  endpoint = API_ENDPOINTS.leetcode,
  focusAreas = DEFAULT_FOCUS_AREAS,
  onUsernameResolved,
  className = "",
}) {
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function loadProfile() {
      setStatus("loading");
      setError("");
      try {
        const query = username ? `?username=${encodeURIComponent(username)}` : "";
        const response = await fetch(`${endpoint}${query}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error(`Profile request failed (${response.status})`);
        const payload = await response.json();
        const normalised = normaliseProfile(payload.data ?? payload, username);
        if (!cancelled) {
          setStats(normalised);
          if (normalised.username && onUsernameResolved) {
            onUsernameResolved(normalised.username);
          }
        }
      } catch (requestError) {
        if (!cancelled && requestError.name !== "AbortError") {
          setError("Live profile unavailable.");
          setStats(null);
        }
      } finally {
        if (!cancelled) setStatus("ready");
      }
    }

    loadProfile();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [endpoint, username, onUsernameResolved]);

  const isLoading = status === "loading";
  const displayUsername = stats?.username || username || "—";
  const totalSolved = stats?.solved ?? 0;

  // Build 3-segment donut arcs proportional to Easy, Medium, Hard solved counts
  const ringSegments = (() => {
    if (!stats || totalSolved <= 0) return [];
    let offset = 0;
    return stats.difficulties
      .filter((d) => d.solved > 0)
      .map((d) => {
        const pct = (d.solved / totalSolved) * 100;
        const segment = {
          name: d.name,
          color: d.color,
          pct,
          offset,
        };
        offset += pct;
        return segment;
      });
  })();

  const difficulties = stats?.difficulties ?? [
    { name: "Easy", solved: null, total: null, ...DIFFICULTY_META.Easy },
    { name: "Medium", solved: null, total: null, ...DIFFICULTY_META.Medium },
    { name: "Hard", solved: null, total: null, ...DIFFICULTY_META.Hard },
  ];

  return (
    <TiltCard
      as="section"
      maxTilt={10}
      hoverScale={1.02}
      perspective={1000}
      className={`bg-[#0d1017] border border-white/[0.08] rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 hover:border-white/[0.16] shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${className}`}
      aria-labelledby="leetcode-title"
      aria-busy={isLoading}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-xl bg-[#161926] border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0"
              aria-hidden="true"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="4" width="18" height="14" rx="2.5" />
                <path d="M8 9l3 2.5L8 14m5 0h3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0">
              <h2 id="leetcode-title" className="text-base sm:text-lg font-bold text-white leading-tight truncate">
                LeetCode
              </h2>
              <p className="text-xs text-slate-400 truncate mt-0.5">@{displayUsername}</p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold tabular-nums shrink-0">
            {stats?.solved != null ? `${stats.solved.toLocaleString()} Solved` : isLoading ? "Loading..." : "— Solved"}
          </span>
        </div>

        {error && (
          <p className="mt-3 text-xs text-amber-400/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5" role="status">
            {error}
          </p>
        )}

        {/* Overview Row: Donut + Rank/Badges/Reputation */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-5 items-center">
          <div
            className={`relative w-[112px] h-[112px] mx-auto sm:mx-0 ${isLoading ? "animate-pulse" : ""}`}
            aria-label={`${stats?.solved ?? "—"} of ${stats?.total ?? "—"} problems solved`}
          >
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="49" fill="none" stroke="#1b202c" strokeWidth="10" />
              {ringSegments.map((seg) => (
                <circle
                  key={seg.name}
                  cx="60"
                  cy="60"
                  r="49"
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="10"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray={`${Math.max(seg.pct - 1.5, 0.5)} 100`}
                  strokeDashoffset={-seg.offset}
                  className="transition-all duration-700"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <strong className="text-2xl font-bold text-white leading-none tabular-nums">
                {stats?.solved != null ? stats.solved.toLocaleString() : "—"}
              </strong>
              <span className="text-[11px] text-slate-400 mt-1 tabular-nums">
                / {stats?.total != null ? stats.total.toLocaleString() : "—"}
              </span>
            </div>
          </div>

          <div className="space-y-3 min-w-0">
            <div
              className={`bg-[#121620] border border-white/[0.07] rounded-xl px-4 py-3 flex items-center justify-between gap-2 ${
                isLoading ? "animate-pulse" : ""
              }`}
            >
              <span className="text-xs text-slate-400 font-medium">Global Rank</span>
              <strong className="text-base sm:text-lg font-bold text-white tabular-nums">
                {stats?.rank != null ? stats.rank.toLocaleString() : "—"}
              </strong>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Badges", value: stats?.badges },
                { label: "Reputation", value: stats?.reputation },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`bg-[#121620] border border-white/[0.07] rounded-xl px-4 py-3 ${
                    isLoading ? "animate-pulse" : ""
                  }`}
                >
                  <span className="block text-xs text-slate-400 font-medium">{stat.label}</span>
                  <strong className="block text-xl font-bold text-white mt-1 tabular-nums">
                    {stat.value != null ? stat.value.toLocaleString() : "—"}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Difficulty Progress Bars */}
        <div className="mt-7 space-y-4">
          {difficulties.map((difficulty) => {
            const solved = difficulty.solved ?? 0;
            const total = difficulty.total ?? 0;
            const solveRate = total > 0 ? ((solved / total) * 100).toFixed(1) : "0.0";
            const barWidth =
              totalSolved > 0 && difficulty.solved != null
                ? Math.min(Math.max((solved / totalSolved) * 100, solved > 0 ? 4 : 0), 100)
                : 0;

            return (
              <div key={difficulty.name} className={isLoading ? "animate-pulse" : ""}>
                <div className="flex items-center justify-between text-xs mb-2 gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: difficulty.color }}
                      aria-hidden="true"
                    />
                    <span className="text-slate-200 font-medium">{difficulty.name}</span>
                  </div>
                  <div className="flex items-center gap-2 tabular-nums">
                    <span className="text-slate-200 font-semibold">
                      {difficulty.solved != null ? difficulty.solved.toLocaleString() : "—"}
                      <span className="text-slate-500 font-normal">
                        /{difficulty.total != null ? difficulty.total.toLocaleString() : "—"}
                      </span>
                    </span>
                    <span className={`font-semibold w-10 text-right ${difficulty.textClass}`}>
                      {difficulty.total != null ? `${solveRate}%` : "—"}
                    </span>
                  </div>
                </div>
                <div
                  className="h-2 w-full rounded-full bg-[#1a1f2b] overflow-hidden"
                  role="progressbar"
                  aria-label={`${difficulty.name}: ${difficulty.solved ?? "—"} of ${difficulty.total ?? "—"} solved`}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={solved}
                >
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${barWidth}%`,
                      backgroundColor: difficulty.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Core Focus Areas */}
      <div className="mt-7 pt-5 border-t border-white/[0.06]">
        <p className="text-xs text-slate-400 font-medium mb-3">Core Focus Areas</p>
        <div className="flex flex-wrap gap-2">
          {focusAreas.map((area) => (
            <span
              key={area}
              className="px-3 py-1.5 rounded-full bg-[#121620] border border-white/[0.08] text-xs text-slate-300 font-medium"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}

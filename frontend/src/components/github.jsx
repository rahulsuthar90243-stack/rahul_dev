import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import TiltCard from "./TiltCard";
import { API_ENDPOINTS } from "../config/api";

const emptyStats = {
  username: "",
  totalRepos: null,
  totalStars: 0,
  totalCommits: 0,
  totalPRs: 0,
  totalIssues: 0,
  contributedTo: 0,
  cadence: [],
  languages: [],
};

const LANGUAGE_COLORS = {
  JavaScript: "#10b981",
  TypeScript: "#6366f1",
  C: "#ec4899",
  "C++": "#f59e0b",
  CSS: "#a78bfa",
  HTML: "#38bdf8",
  Java: "#94a3b8",
  Python: "#22c55e",
};

const FALLBACK_COLORS = [
  "#10b981",
  "#6366f1",
  "#ec4899",
  "#f59e0b",
  "#a78bfa",
  "#38bdf8",
  "#94a3b8",
  "#22c55e",
];

function getLanguageColor(name, index) {
  return LANGUAGE_COLORS[name] || FALLBACK_COLORS[index % FALLBACK_COLORS.length];
}

function getCadenceClass(count, maxCount) {
  if (!count || maxCount <= 0) return "bg-[#1b2230]";
  const ratio = count / maxCount;
  if (ratio <= 0.25) return "bg-emerald-950";
  if (ratio <= 0.5) return "bg-emerald-700/80";
  if (ratio <= 0.75) return "bg-emerald-500/85";
  return "bg-emerald-400";
}

export default function Github({
  username = import.meta.env.VITE_GITHUB_USERNAME,
  endpoint = API_ENDPOINTS.github,
  onUsernameResolved,
  className = "",
}) {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const query = username ? `?username=${encodeURIComponent(username)}` : "";

    async function loadGithubStats() {
      try {
        const response = await fetch(`${endpoint}${query}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("GitHub request failed");
        const payload = { ...emptyStats, ...(await response.json()) };
        setStats(payload);
        if (payload.username && onUsernameResolved) {
          onUsernameResolved(payload.username);
        }
      } catch (requestError) {
        if (requestError.name !== "AbortError") setError("GitHub stats unavailable.");
      }
    }

    loadGithubStats();
    return () => controller.abort();
  }, [endpoint, username, onUsernameResolved]);

  const isLoading = !stats && !error;
  const data = stats || emptyStats;
  const displayUsername = data.username || username || "—";
  const topLanguages = data.languages.slice(0, 8);

  const cadenceBuckets =
    Array.isArray(data.cadence) && data.cadence.length > 0
      ? data.cadence.slice(-16)
      : Array.from({ length: 16 }, () => 0);
  const maxCadence = Math.max(...cadenceBuckets, 0);

  const statItems = [
    {
      label: "Total Stars",
      value: data.totalStars,
      iconColor: "text-amber-400",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path
            d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: "Total Commits",
      value: data.totalCommits,
      iconColor: "text-emerald-400",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M3 12h5.5m7 0H21" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      label: "Total PRs",
      value: data.totalPRs,
      iconColor: "text-indigo-400",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="18" r="2.5" />
          <path d="M6 8.5v7M18 15.5V10a3 3 0 0 0-3-3h-3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: "Total Issues",
      value: data.totalIssues,
      iconColor: "text-rose-400",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      label: "Contributed",
      value: data.contributedTo,
      iconColor: "text-emerald-400",
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path
            d="M4 6.5A2.5 2.5 0 0 1 6.5 4H10l2 2h5.5A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <TiltCard
      as="section"
      maxTilt={10}
      hoverScale={1.02}
      perspective={1000}
      className={`bg-[#0d1017] border border-white/[0.08] rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 hover:border-white/[0.16] shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${className}`}
      aria-labelledby="github-title"
      aria-busy={isLoading}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-xl bg-[#101d1b] border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0"
              aria-hidden="true"
            >
              <FaGithub className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 id="github-title" className="text-base sm:text-lg font-bold text-white leading-tight truncate">
                GitHub
              </h2>
              <p className="text-xs text-slate-400 truncate mt-0.5">@{displayUsername}</p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold tabular-nums shrink-0">
            {data.totalRepos != null ? `${data.totalRepos} Repos` : isLoading ? "Loading..." : "— Repos"}
          </span>
        </div>

        {error && (
          <p className="mt-3 text-xs text-amber-400/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5" role="status">
            {error}
          </p>
        )}

        {/* 5 Stat Boxes */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {statItems.map((item) => (
            <div
              key={item.label}
              className={`bg-[#121620] border border-white/[0.07] rounded-xl p-3 flex flex-col justify-between min-h-[92px] hover:border-white/[0.14] transition-colors ${
                isLoading ? "animate-pulse" : ""
              }`}
            >
              <span className={item.iconColor} aria-hidden="true">
                {item.icon}
              </span>
              <div className="mt-2">
                <strong className="block text-lg font-bold text-white tabular-nums whitespace-nowrap leading-tight">
                  {stats ? Number(item.value).toLocaleString() : "—"}
                </strong>
                <span className="block text-[11px] text-slate-400 leading-snug mt-0.5">{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Contribution Cadence */}
        <div className="mt-4 bg-[#121620] border border-white/[0.07] rounded-xl p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs text-slate-300 font-medium">Contribution Cadence</span>
            <span className="text-xs font-semibold text-emerald-400 tabular-nums">
              {stats ? `${Number(data.totalCommits).toLocaleString()} commits` : "— commits"}
            </span>
          </div>
          <div className="flex items-center gap-1.5" aria-label="Recent 16-week contribution cadence">
            {cadenceBuckets.map((count, index) => (
              <span
                key={index}
                title={`${count} contributions`}
                className={`flex-1 h-2.5 rounded-full transition-colors duration-300 ${getCadenceClass(
                  count,
                  maxCadence
                )}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Languages % */}
      <div className="mt-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-indigo-400" aria-hidden="true">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v9l6.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="text-sm font-semibold text-white">Languages %</h3>
          </div>
          <span className="text-xs text-slate-400">Top 8 across repositories</span>
        </div>

        {/* Stacked Segmented Bar */}
        <div className="h-2.5 w-full rounded-full bg-[#1a1f2b] overflow-hidden flex gap-[2px]">
          {topLanguages.map((lang, index) => (
            <div
              key={lang.name}
              title={`${lang.name}: ${lang.percentage}%`}
              className="h-full transition-all duration-700"
              style={{
                width: `${lang.percentage}%`,
                backgroundColor: getLanguageColor(lang.name, index),
              }}
            />
          ))}
        </div>

        {/* 2x4 Language Grid */}
        {topLanguages.length > 0 ? (
          <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {topLanguages.map((lang, index) => (
              <div
                key={lang.name}
                className="bg-[#121620] border border-white/[0.07] rounded-lg px-2 py-2 flex items-center justify-between gap-1 text-[11px]"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: getLanguageColor(lang.name, index) }}
                    aria-hidden="true"
                  />
                  <span className="text-slate-200 font-medium truncate">{lang.name}</span>
                </div>
                <span className="text-slate-400 tabular-nums shrink-0">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-xs text-slate-400">
            {isLoading ? "Loading languages..." : "No language data found."}
          </p>
        )}
      </div>
    </TiltCard>
  );
}

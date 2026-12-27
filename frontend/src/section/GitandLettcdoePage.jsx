import { useState } from "react";
import LeetCode from "../components/LeetCode";
import Github from "../components/github";

export default function GitandLettcdoePage() {
  const configuredLeetcodeUsername = import.meta.env.VITE_LEETCODE_USERNAME;
  const configuredGithubUsername = import.meta.env.VITE_GITHUB_USERNAME;
  const [leetcodeLinkUser, setLeetcodeLinkUser] = useState(configuredLeetcodeUsername || "Rahul901");
  const [githubLinkUser, setGithubLinkUser] = useState(configuredGithubUsername || "rahulsuthar90243-stack");

  return (
    <section
      id="coding-activity"
      className="w-full px-4 sm:px-6 lg:px-8 py-20 bg-[#06080d] text-white relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10141d] border border-white/[0.08] text-xs font-medium text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Live Engineering Activity
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              <span className="text-emerald-400">Coding</span> &amp; Open Source
            </h2>

            <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
              Algorithmic problem-solving on LeetCode paired with full-stack contributions, pull
              requests, and language footprint on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://leetcode.com/u/${encodeURIComponent(leetcodeLinkUser)}/`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10141d] border border-white/[0.09] hover:border-white/[0.2] hover:bg-[#151a26] text-xs sm:text-sm font-medium text-slate-200 transition-colors"
            >
              <svg
                className="w-4 h-4 text-indigo-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="14" rx="2.5" />
                <path d="M8 9l3 2.5L8 14m5 0h3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>LeetCode</span>
              <span className="text-slate-400" aria-hidden="true">↗</span>
            </a>

            <a
              href={`https://github.com/${encodeURIComponent(githubLinkUser)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#10141d] border border-white/[0.09] hover:border-white/[0.2] hover:bg-[#151a26] text-xs sm:text-sm font-medium text-slate-200 transition-colors"
            >
              <svg
                className="w-4 h-4 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="16" rx="2.5" />
                <path d="M12 9v6m-3-3l3-3 3 3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>GitHub</span>
              <span className="text-slate-400" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Two Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <LeetCode username={configuredLeetcodeUsername} onUsernameResolved={setLeetcodeLinkUser} />
          <Github username={configuredGithubUsername} onUsernameResolved={setGithubLinkUser} />
        </div>
      </div>
    </section>
  );
}

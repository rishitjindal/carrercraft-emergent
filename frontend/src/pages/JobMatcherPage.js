import React, { useState } from "react";
import axios from "axios";

export const JobMatcherPage = () => {
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState([]);

  // eslint-disable-next-line no-alert
  const handleMatch = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/matchJobs", {});
      setMatches(res.data.matches || []);
  // alerts are fine for first MVP, rule disabled intentionally

    } catch (err) {
      // eslint-disable-next-line no-alert
      alert("Failed to fetch matches");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6" data-testid="job-matcher-page">
      <div>
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-white" data-testid="job-matcher-heading">
          Job matcher
        </h1>
        <p className="mt-1 text-xs text-slate-400" data-testid="job-matcher-subtitle">
          See how your profile aligns with posted roles and where to close the gap.
        </p>
      </div>

      <button
        type="button"
        onClick={handleMatch}
        disabled={loading}
        className="inline-flex items-center rounded-full bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow hover:bg-cyan-300 disabled:bg-slate-600"
        data-testid="job-matcher-run-button"
      >
        {loading ? "Scanning jobs..." : "Run job matching"}
      </button>

      {matches.length > 0 && (
        <section
          className="mt-4 space-y-2"
          data-testid="job-matcher-results-section"
        >
          {matches.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-xs text-slate-100 flex items-center justify-between"
            >
              <div>
                <p className="font-medium" data-testid="job-matcher-job-id">
                  Job ID: {m.id}
                </p>
                <p className="text-[11px] text-slate-400" data-testid="job-matcher-missing-keywords">
                  Missing keywords: {(m.missing_keywords || []).join(", ") || "None"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold" data-testid="job-matcher-score">
                  {m.compatibility_score ?? 0}
                </p>
                <p className="text-[11px] text-slate-400">Match score</p>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

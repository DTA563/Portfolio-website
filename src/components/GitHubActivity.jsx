import { useState, useEffect } from 'react';
import { Github, GitCommit, ExternalLink } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);

  if (mins < 60)    return `${mins}m ago`;
  if (hours < 24)   return `${hours}h ago`;
  if (days < 7)     return `${days}d ago`;
  if (weeks < 5)    return `${weeks}w ago`;
  return             `${months}mo ago`;
}

const LANG_COLORS = {
  TypeScript:  '#3178c6',
  JavaScript:  '#f1e05a',
  Python:      '#3572A5',
  Rust:        '#dea584',
  HTML:        '#e34c26',
  CSS:         '#563d7c',
  Java:        '#b07219',
};

export default function GitHubActivity() {
  const [repos,   setRepos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/DTA563/repos?sort=pushed&per_page=4&type=public')
      .then(r => {
        if (!r.ok) throw new Error('rate limited');
        return r.json();
      })
      .then(data => {
        // Filter out forks, show own repos first
        const sorted = data
          .filter(r => !r.fork)
          .slice(0, 4);
        setRepos(sorted);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h2 className="font-mono text-[#6e7681] uppercase tracking-widest mb-3 flex items-center gap-1.5"
         style={{ fontSize: '11px' }}>
        <Github size={12} /> Recent GitHub Activity
      </h2>

      {loading && (
        <div
          aria-label="Loading repositories"
          className="bg-[#161b22] border border-[#30363d] rounded-lg divide-y divide-[#30363d]"
        >
          {[0, 1, 2, 3].map(idx => (
            <div key={idx} className="flex items-center justify-between px-4 py-3 animate-pulse">
              <div className="space-y-1.5 flex-1">
                <div className="h-3 w-36 bg-[#21262d] rounded" />
                <div className="h-2.5 w-16 bg-[#21262d] rounded ml-5" />
              </div>
              <div className="h-2.5 w-10 bg-[#21262d] rounded ml-3" />
            </div>
          ))}
          <div className="px-4 py-2 flex justify-center animate-pulse">
            <div className="h-2.5 w-32 bg-[#21262d] rounded" />
          </div>
        </div>
      )}

      {error && (
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4">
          <p className="font-mono text-[#6e7681] text-xs">
            GitHub API rate limited.{' '}
            <a href="https://github.com/DTA563" target="_blank" rel="noopener noreferrer"
               className="text-[#58a6ff] hover:underline">
              View profile →
            </a>
          </p>
        </div>
      )}

      {!loading && !error && repos.length > 0 && (
        <Reveal>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg divide-y divide-[#30363d]">
          {repos.map(repo => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 hover:bg-[#21262d] transition-colors group"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <GitCommit size={12} className="text-[#6e7681] shrink-0" />
                  <p
                    className="text-[#c9d1d9] group-hover:text-[#58a6ff] transition-colors truncate font-mono"
                    style={{ fontSize: '12px' }}
                  >
                    {repo.name}
                  </p>
                </div>
                {repo.language && (
                  <div className="flex items-center gap-1.5 mt-0.5 pl-5">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: LANG_COLORS[repo.language] ?? '#8b949e' }}
                    />
                    <span className="text-[#6e7681]" style={{ fontSize: '10px' }}>
                      {repo.language}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <span className="font-mono text-[#6e7681]" style={{ fontSize: '10px' }}>
                  {timeAgo(repo.pushed_at)}
                </span>
                <ExternalLink size={10} className="text-[#484f58] group-hover:text-[#58a6ff] transition-colors" />
              </div>
            </a>
          ))}

          {/* Link to full profile */}
          <a
            href="https://github.com/DTA563"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 px-4 py-2 hover:bg-[#21262d] transition-colors"
          >
            <span className="font-mono text-[#6e7681] hover:text-[#58a6ff] transition-colors"
                  style={{ fontSize: '10px' }}>
              View all repositories →
            </span>
          </a>
        </div>
        </Reveal>
      )}
    </div>
  );
}

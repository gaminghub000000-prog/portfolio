"use client";

import { useState } from "react";
import type { Clip } from "@/data/portfolio";
import { site } from "@/data/portfolio";

type EditorPortfolioProps = {
  initialClips: Clip[];
};

export function EditorPortfolio({ initialClips }: EditorPortfolioProps) {
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string>(initialClips[0]?.id ?? "");
  const [playing, setPlaying] = useState(false);
  const [failedThumbs, setFailedThumbs] = useState<string[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const visibleClips = initialClips.filter((c) => !hiddenIds.includes(c.id));
  const activeClip = visibleClips.find((c) => c.id === activeId) ?? visibleClips[0];

  function selectClip(id: string) {
    setActiveId(id);
    setPlaying(false);
  }

  function handleVideoError(id: string) {
    setHiddenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const nextClip = initialClips.find((c) => c.id !== id && !hiddenIds.includes(c.id));
    if (nextClip) {
      setActiveId(nextClip.id);
      setPlaying(false);
    }
  }

  async function handleCopy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
    } catch {
      setCopiedKey(value);
    }
    setTimeout(() => {
      setCopiedKey((current) => (current === key || current === value ? null : current));
    }, 2000);
  }

  const emailLabel = `${site.email} · copy`;
  const discordLabel = `Discord: ${site.discord} · copy`;

  return (
    <>
      <header>
        <span>
          {site.brand}
          <b>.</b>
          {site.brandSuffix}
        </span>
        <a href="#contact">Hire me ↓</a>
      </header>

      <main className="editor">
        <div className="stage">
          <div className={`screen${activeClip?.tall ? " tall" : ""}`}>
            {activeClip?.file ? (
              <video
                key={activeClip.id}
                src={activeClip.file}
                muted
                autoPlay
                loop
                controls
                playsInline
                onError={() => handleVideoError(activeClip.id)}
              />
            ) : activeClip?.embed && playing ? (
              <iframe
                key={`${activeClip.id}-iframe`}
                src={activeClip.embed}
                title={activeClip.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : activeClip ? (
              <button
                type="button"
                className="start"
                onClick={() => setPlaying(true)}
              >
                {activeClip.thumb && !failedThumbs.includes(activeClip.id) && (
                  <img
                    src={activeClip.thumb}
                    alt={activeClip.title}
                    onError={() =>
                      setFailedThumbs((prev) =>
                        prev.includes(activeClip.id) ? prev : [...prev, activeClip.id]
                      )
                    }
                  />
                )}
                <span>▶ PLAY EDIT</span>
              </button>
            ) : null}
          </div>
        </div>

        <div className="info">
          <span>
            <strong>{activeClip?.title ?? ""}</strong>{" "}
            <span className="meta">{activeClip?.meta ?? ""}</span>
          </span>
          {activeClip?.url && (
            <a href={activeClip.url} target="_blank" rel="noopener noreferrer">
              Open original ↗
            </a>
          )}
        </div>

        <div className="timeline">
          <div className="ruler" />
          <div className="track">
            {visibleClips.map((clip) => (
              <button
                key={clip.id}
                type="button"
                className="clip"
                aria-pressed={activeClip?.id === clip.id}
                style={clip.thumb ? { backgroundImage: `url("${clip.thumb}")` } : undefined}
                onClick={() => selectClip(clip.id)}
              >
                <span>{clip.title}</span>
                <small>{clip.meta}</small>
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer id="contact">
        <h2>
          Send me
          <br />
          your VOD
        </h2>
        <p>{site.description}</p>
        <div className="links">
          <button type="button" onClick={() => handleCopy("email", site.email)}>
            {copiedKey === "email"
              ? "Copied!"
              : copiedKey === site.email
                ? site.email
                : emailLabel}
          </button>
          <button type="button" onClick={() => handleCopy("discord", site.discord)}>
            {copiedKey === "discord"
              ? "Copied!"
              : copiedKey === site.discord
                ? site.discord
                : discordLabel}
          </button>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </div>
      </footer>
    </>
  );
}

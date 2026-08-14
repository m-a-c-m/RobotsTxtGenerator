"use client";

import { useState, useCallback, useMemo } from "react";
import { FiCopy, FiCheck, FiDownload, FiPlus, FiTrash2 } from "react-icons/fi";

interface Props { locale?: string; }

const KNOWN_BOTS = ["Googlebot", "Bingbot", "GPTBot", "ClaudeBot", "CCBot", "Applebot", "Yandex", "Baiduspider"];

interface Rule { id: number; agent: string; disallow: string[]; allow: string[]; }

let ruleIdSeq = 0;

export default function RobotsTxtGenerator({ locale = "es" }: Props) {
  const isEs = locale === "es";

  const [mode, setMode] = useState<"allow-all" | "block-all" | "custom">("allow-all");
  const [rules, setRules] = useState<Rule[]>([
    { id: ruleIdSeq++, agent: "*", disallow: [], allow: [] },
  ]);
  const [sitemapUrl, setSitemapUrl] = useState("");
  const [crawlDelay, setCrawlDelay] = useState("");
  const [blockedBots, setBlockedBots] = useState<Set<string>>(new Set());
  const [customBot, setCustomBot] = useState("");
  const [copied, setCopied] = useState(false);

  const addRule = useCallback(() => {
    setRules((rs) => [...rs, { id: ruleIdSeq++, agent: "*", disallow: [], allow: [] }]);
  }, []);

  const removeRule = useCallback((id: number) => {
    setRules((rs) => rs.filter((r) => r.id !== id));
  }, []);

  const updateRule = useCallback((id: number, field: "agent", value: string) => {
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }, []);

  const updatePaths = useCallback((id: number, field: "disallow" | "allow", value: string) => {
    const paths = value.split("\n").map((l) => l.trim()).filter(Boolean);
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: paths } : r)));
  }, []);

  const toggleBot = useCallback((bot: string) => {
    setBlockedBots((prev) => {
      const next = new Set(prev);
      if (next.has(bot)) next.delete(bot); else next.add(bot);
      return next;
    });
  }, []);

  const output = useMemo(() => {
    const lines: string[] = [];

    if (mode === "allow-all") {
      lines.push("User-agent: *", "Allow: /");
    } else if (mode === "block-all") {
      lines.push("User-agent: *", "Disallow: /");
    } else {
      for (const rule of rules) {
        if (!rule.agent) continue;
        lines.push(`User-agent: ${rule.agent}`);
        for (const p of rule.allow) lines.push(`Allow: ${p}`);
        for (const p of rule.disallow) lines.push(`Disallow: ${p}`);
        if (rule.disallow.length === 0 && rule.allow.length === 0) lines.push("Disallow:");
        lines.push("");
      }
      if (lines[lines.length - 1] === "") lines.pop();
    }

    if (crawlDelay.trim() && /^\d+$/.test(crawlDelay.trim())) {
      lines.push("", `Crawl-delay: ${crawlDelay.trim()}`);
    }

    for (const bot of blockedBots) {
      lines.push("", `User-agent: ${bot}`, "Disallow: /");
    }

    if (sitemapUrl.trim()) {
      lines.push("", `Sitemap: ${sitemapUrl.trim()}`);
    }

    return lines.join("\n").trim() + "\n";
  }, [mode, rules, crawlDelay, blockedBots, sitemapUrl]);

  const copy = useCallback(async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [output]);

  const download = useCallback(() => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "robots.txt";
    a.click();
    URL.revokeObjectURL(url);
  }, [output]);

  const btnToggle = (active: boolean) =>
    `rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
      active
        ? "border-primary/50 bg-primary/10 text-primary"
        : "border-border/30 bg-surface/60 text-text-muted hover:text-text"
    }`;

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-border/20 bg-surface/30 p-4">
        <label className="mb-2 block text-sm font-medium text-text-muted">{isEs ? "Modo" : "Mode"}</label>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setMode("allow-all")} className={btnToggle(mode === "allow-all")}>{isEs ? "Permitir todo" : "Allow all"}</button>
          <button onClick={() => setMode("block-all")} className={btnToggle(mode === "block-all")}>{isEs ? "Bloquear todo" : "Block all"}</button>
          <button onClick={() => setMode("custom")} className={btnToggle(mode === "custom")}>{isEs ? "Reglas personalizadas" : "Custom rules"}</button>
        </div>
      </div>

      {mode === "custom" && (
        <div className="space-y-3">
          {rules.map((rule) => (
            <div key={rule.id} className="space-y-3 rounded-xl border border-border/20 bg-surface/30 p-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={rule.agent}
                  onChange={(e) => updateRule(rule.id, "agent", e.target.value)}
                  placeholder="User-agent (* = todos)"
                  className="flex-1 rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
                />
                {rules.length > 1 && (
                  <button onClick={() => removeRule(rule.id)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/30 bg-surface/60 text-text-muted hover:border-red-500/40 hover:text-red-400">
                    <FiTrash2 className="text-sm" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-text-muted/70">{isEs ? "Bloquear rutas (Disallow, una por línea)" : "Block paths (Disallow, one per line)"}</label>
                  <textarea
                    defaultValue={rule.disallow.join("\n")}
                    onChange={(e) => updatePaths(rule.id, "disallow", e.target.value)}
                    placeholder="/admin/&#10;/private/"
                    rows={3}
                    className="w-full resize-none rounded-lg border border-border/30 bg-surface/60 px-3 py-2 font-mono text-xs text-text"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-text-muted/70">{isEs ? "Permitir rutas (Allow, una por línea)" : "Allow paths (Allow, one per line)"}</label>
                  <textarea
                    defaultValue={rule.allow.join("\n")}
                    onChange={(e) => updatePaths(rule.id, "allow", e.target.value)}
                    placeholder="/public/"
                    rows={3}
                    className="w-full resize-none rounded-lg border border-border/30 bg-surface/60 px-3 py-2 font-mono text-xs text-text"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addRule}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border/40 bg-surface/20 px-4 py-2.5 text-sm text-text-muted transition-colors hover:border-primary/40 hover:text-primary"
          >
            <FiPlus /> {isEs ? "Añadir otro User-agent" : "Add another User-agent"}
          </button>
        </div>
      )}

      <div className="space-y-3 rounded-xl border border-border/20 bg-surface/30 p-4">
        <div>
          <label className="mb-2 block text-xs text-text-muted/70">{isEs ? "Bloquear bots de IA / rastreadores específicos" : "Block AI bots / specific crawlers"}</label>
          <div className="flex flex-wrap gap-2">
            {[...KNOWN_BOTS, ...Array.from(blockedBots).filter((b) => !(KNOWN_BOTS as readonly string[]).includes(b))].map((bot) => (
              <button key={bot} onClick={() => toggleBot(bot)} className={btnToggle(blockedBots.has(bot))}>{bot}</button>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <input
              type="text" value={customBot} onChange={(e) => setCustomBot(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && customBot.trim()) { toggleBot(customBot.trim()); setCustomBot(""); } }}
              placeholder={isEs ? "Otro bot (nombre exacto del User-agent)…" : "Another bot (exact User-agent name)…"}
              className="flex-1 rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
            />
            <button
              onClick={() => { if (customBot.trim()) { toggleBot(customBot.trim()); setCustomBot(""); } }}
              className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
            >
              {isEs ? "Añadir" : "Add"}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-text-muted/70">Crawl-delay ({isEs ? "segundos, opcional" : "seconds, optional"})</label>
            <input
              type="text" value={crawlDelay} onChange={(e) => setCrawlDelay(e.target.value)}
              placeholder="10"
              className="w-full rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-text-muted/70">Sitemap URL ({isEs ? "opcional" : "optional"})</label>
            <input
              type="text" value={sitemapUrl} onChange={(e) => setSitemapUrl(e.target.value)}
              placeholder="https://tusitio.com/sitemap.xml"
              className="w-full rounded-lg border border-border/30 bg-surface/60 px-3 py-2 text-sm text-text"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-text-muted">{isEs ? "Resultado (robots.txt)" : "Result (robots.txt)"}</label>
          <div className="flex gap-2">
            <button onClick={copy} className="flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/20">
              {copied ? <><FiCheck className="text-xs" /> {isEs ? "Copiado" : "Copied"}</> : <><FiCopy className="text-xs" /> {isEs ? "Copiar" : "Copy"}</>}
            </button>
            <button onClick={download} className="flex items-center gap-1.5 rounded-lg border border-border/30 bg-surface/60 px-2.5 py-1 text-xs font-medium text-text-muted transition-colors hover:text-text">
              <FiDownload className="text-xs" /> {isEs ? "Descargar" : "Download"}
            </button>
          </div>
        </div>
        <textarea
          value={output}
          readOnly
          rows={14}
          spellCheck={false}
          className="w-full resize-none rounded-xl border border-border/30 bg-surface/40 px-4 py-3 font-mono text-sm text-text"
        />
      </div>
    </div>
  );
}

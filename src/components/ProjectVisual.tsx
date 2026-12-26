import { useState } from 'react';
import { ArrowRight, Database, Film, Image as ImageIcon, Layers, Search, Sparkles, UploadCloud } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ScreenshotFrameProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ScreenshotFrame({ src, alt, title, className = '' }: ScreenshotFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F3F3F0] text-[#57534E] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-6 h-6 mb-2 text-[#1D4ED8]" aria-hidden="true" />
        <p className="text-sm font-medium text-[#111110]">{title}</p>
        <p className="text-xs text-[#57534E] mt-1">Preview unavailable</p>
      </div>
    );
  }

  const hasCustomFit = /\bobject-(contain|cover|fill|none|scale-down)\b/.test(className);
  const fitClass = hasCustomFit ? '' : 'object-cover object-top';

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full ${fitClass} ${className}`}
    />
  );
}

interface ArchitectureVisualProps {
  type: NonNullable<ProjectItem['diagramType']>;
}

/**
 * Clean architectural workflow previews for resume projects that do not have
 * uploaded screenshots—crafted as crisp editorial UI schematics rather than
 * placeholder image boxes.
 */
export function ArchitectureVisual({ type }: ArchitectureVisualProps) {
  if (type === 'ecommerce') {
    return (
      <div className="w-full h-full bg-[#F5F5F2] border-b border-[#E5E5E0] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#57534E] font-mono">
          <span>Vector Discovery Pipeline</span>
          <span className="tabular-nums">Next.js 16 · MongoDB</span>
        </div>

        <div className="grid grid-cols-3 gap-3 my-6 items-center">
          <div className="bg-white border border-[#E5E5E0] rounded-lg p-3">
            <Search className="w-4 h-4 text-[#1D4ED8] mb-2" aria-hidden="true" />
            <p className="text-xs font-medium text-[#111110]">User Query</p>
            <p className="text-[11px] text-[#57534E] mt-0.5 leading-snug">Natural language intent</p>
          </div>

          <div className="bg-[#1D4ED8] text-white rounded-lg p-3">
            <Sparkles className="w-4 h-4 mb-2 text-blue-100" aria-hidden="true" />
            <p className="text-xs font-medium">LangChain</p>
            <p className="text-[11px] text-blue-100 mt-0.5 leading-snug">GenAI embeddings</p>
          </div>

          <div className="bg-white border border-[#E5E5E0] rounded-lg p-3">
            <Database className="w-4 h-4 text-[#111110] mb-2" aria-hidden="true" />
            <p className="text-xs font-medium text-[#111110]">Vector Match</p>
            <p className="text-[11px] text-[#57534E] mt-0.5 leading-snug">Ranked catalog items</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#E5E5E0] text-xs text-[#57534E]">
          <span>Semantic search &amp; recommendations</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#111110]" aria-hidden="true" />
        </div>
      </div>
    );
  }

  if (type === 'thumbnail') {
    return (
      <div className="w-full h-full bg-[#111110] text-white p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
          <span>Generation &amp; CDN Flow</span>
          <span className="tabular-nums">FastAPI · OpenAI</span>
        </div>

        <div className="my-6 space-y-3">
          <div className="flex items-center gap-3 bg-stone-900 border border-stone-800 rounded-lg p-3">
            <div className="w-8 h-8 rounded bg-[#1D4ED8] flex items-center justify-center shrink-0">
              <ImageIcon className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">Prompt to YouTube Thumbnail</p>
              <p className="text-[11px] text-stone-400 truncate">OpenAI image synthesis &amp; ImageKit delivery</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-[11px]">
            <div className="bg-stone-900/70 border border-stone-800 rounded-lg px-3 py-2.5 text-stone-300">
              Firebase Auth · Per-user history
            </div>
            <div className="bg-stone-900/70 border border-stone-800 rounded-lg px-3 py-2.5 text-stone-300">
              SQLite · FastAPI REST service
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-800 text-xs text-stone-400">
          <span>Optimized CDN delivery</span>
          <ArrowRight className="w-3.5 h-3.5 text-stone-300" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#F5F5F2] border-b border-[#E5E5E0] p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-[#57534E] font-mono">
        <span>Media Upload Architecture</span>
        <span className="tabular-nums">Sub-3s UI Feedback</span>
      </div>

      <div className="my-6 bg-white border border-[#E5E5E0] rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <UploadCloud className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
            <span className="text-xs font-medium text-[#111110]">Optimistic Upload Queue</span>
          </div>
          <span className="text-[11px] font-mono text-[#1D4ED8] tabular-nums">ImageKit SDK</span>
        </div>

        <div className="w-full h-1.5 bg-[#E5E5E0] rounded-full overflow-hidden">
          <div className="w-4/5 h-full bg-[#1D4ED8] rounded-full" />
        </div>

        <div className="flex items-center gap-3 text-[11px] text-[#57534E]">
          <span className="flex items-center gap-1">
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            Next.js + Express
          </span>
          <span aria-hidden="true">·</span>
          <span>JWT &amp; bcrypt auth</span>
          <span aria-hidden="true">·</span>
          <span>MongoDB</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#E5E5E0] text-xs text-[#57534E]">
        <span>Authenticated video pipeline</span>
        <ArrowRight className="w-3.5 h-3.5 text-[#111110]" aria-hidden="true" />
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "image-to-video" | "ref-video" | "template";

const modes: { id: Mode; title: string; desc: string; icon: React.ReactNode; tag?: string }[] = [
  {
    id: "image-to-video",
    title: "产品图 → 视频",
    desc: "上传产品图 + 设置提示词参数，AI 自动生成营销视频",
    tag: "推荐",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
  {
    id: "ref-video",
    title: "参考视频 → 视频",
    desc: "上传爆款参考视频 + 产品素材，生成同风格视频",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: "template",
    title: "品类模板生成",
    desc: "选择品类预设模板，快速生成标准化营销视频",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
];

const categories = ["美妆护肤", "服装配饰", "食品饮料", "3C数码", "家居日用"];

const tones = [
  { id: "professional", label: "专业", icon: "🎯" },
  { id: "realistic", label: "写实", icon: "📸" },
  { id: "relaxing", label: "解压", icon: "🧘" },
  { id: "fashion", label: "时尚", icon: "✨" },
  { id: "fun", label: "趣味", icon: "🎉" },
  { id: "premium", label: "高端", icon: "💎" },
];

export default function CreatePage() {
  const router = useRouter();
  const [selectedMode, setSelectedMode] = useState<Mode>("image-to-video");
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTones, setSelectedTones] = useState<string[]>([]);
  const [visualHook, setVisualHook] = useState("");
  const [step, setStep] = useState(1);

  const toggleTone = (id: string) => {
    setSelectedTones((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const simulateUpload = () => {
    setUploadedFiles((prev) => [...prev, `product-${prev.length + 1}.png`]);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-white mb-1">创建新视频</h1>
        <p className="text-sm text-zinc-500">选择创作模式，上传素材，AI 为你生成营销短视频</p>
      </div>

      {/* 步骤指示器 */}
      <div className="flex items-center gap-2 mb-8">
        {[
          { n: 1, label: "选择模式" },
          { n: 2, label: "上传素材" },
          { n: 3, label: "基础设定" },
        ].map((s, i) => (
          <div key={s.n} className="flex items-center gap-2">
            <button
              onClick={() => setStep(s.n)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                step === s.n
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  : step > s.n
                  ? "bg-zinc-800/50 text-emerald-400 border border-zinc-800"
                  : "bg-zinc-900/60 text-zinc-500 border border-zinc-800/60"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  step === s.n
                    ? "bg-indigo-500 text-white"
                    : step > s.n
                    ? "bg-emerald-500/20 text-emerald-400"
                    : "bg-zinc-800 text-zinc-500"
                }`}
              >
                {step > s.n ? "✓" : s.n}
              </span>
              {s.label}
            </button>
            {i < 2 && (
              <div className={`w-12 h-px ${step > s.n ? "bg-emerald-500/30" : "bg-zinc-800"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: 选择模式 */}
      {step === 1 && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-3 gap-4 mb-8">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setSelectedMode(mode.id)}
                className={`relative text-left p-6 rounded-2xl border transition-all group ${
                  selectedMode === mode.id
                    ? "bg-indigo-500/5 border-indigo-500/30"
                    : "bg-zinc-900/60 border-zinc-800/60 hover:border-zinc-700/60"
                }`}
              >
                {mode.tag && (
                  <span className="absolute top-4 right-4 text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {mode.tag}
                  </span>
                )}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    selectedMode === mode.id
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "bg-zinc-800/50 text-zinc-400 group-hover:text-zinc-300"
                  } transition-colors`}
                >
                  {mode.icon}
                </div>
                <h3 className="text-sm font-medium text-white mb-1.5">{mode.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{mode.desc}</p>
                {selectedMode === mode.id && (
                  <div className="absolute bottom-4 right-4">
                    <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep(2)}
              className="h-10 px-6 bg-gradient-brand hover:opacity-90 text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2"
            >
              下一步
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: 上传素材 */}
      {step === 2 && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-2 gap-6">
            {/* 上传区域 */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">
                {selectedMode === "ref-video" ? "上传参考视频" : "上传产品图片"}
              </h3>
              <div
                onClick={simulateUpload}
                className="upload-zone rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer min-h-[280px]"
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-800/50 flex items-center justify-center text-zinc-500 mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="text-sm text-zinc-400 mb-1">
                  点击或拖拽{selectedMode === "ref-video" ? "视频" : "图片"}到此处
                </p>
                <p className="text-xs text-zinc-600">
                  {selectedMode === "ref-video"
                    ? "支持 MP4/MOV, 最大 200MB"
                    : "支持 PNG/JPG/WEBP, 推荐白底图, 最大 20MB"}
                </p>
              </div>

              {/* 已上传文件 */}
              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  {uploadedFiles.map((file, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-800/60 rounded-xl px-4 py-3"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="text-indigo-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-zinc-300 truncate">{file}</p>
                        <p className="text-xs text-zinc-600">1.2 MB</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i));
                        }}
                        className="text-zinc-600 hover:text-red-400 transition-colors"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 产品链接 */}
            <div>
              <h3 className="text-sm font-medium text-white mb-4">或输入产品链接</h3>
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6">
                <label className="block text-xs text-zinc-500 mb-2">产品链接（自动抓取信息）</label>
                <input
                  type="url"
                  placeholder="粘贴 TikTok Shop / Amazon / 淘宝 链接"
                  className="w-full h-11 px-4 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
                />
                <div className="flex gap-2 mt-3">
                  {["TikTok Shop", "Amazon", "淘宝", "京东"].map((p) => (
                    <span key={p} className="text-[10px] px-2 py-1 rounded-md bg-zinc-800 text-zinc-500 border border-zinc-700/50">
                      {p}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-zinc-800/60">
                  <label className="block text-xs text-zinc-500 mb-2">产品名称</label>
                  <input
                    type="text"
                    placeholder="如：清爽控油洗面奶 200ml"
                    className="w-full h-11 px-4 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all mb-4"
                  />
                  <label className="block text-xs text-zinc-500 mb-2">产品卖点</label>
                  <textarea
                    placeholder="如：氨基酸温和配方，深层清洁不紧绷..."
                    rows={3}
                    className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(1)}
              className="h-10 px-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-xl transition-colors"
            >
              上一步
            </button>
            <button
              onClick={() => setStep(3)}
              className="h-10 px-6 bg-gradient-brand hover:opacity-90 text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2"
            >
              下一步
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: 基础设定 */}
      {step === 3 && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              {/* 品类选择 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6">
                <h3 className="text-sm font-medium text-white mb-4">产品品类</h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`h-9 px-4 rounded-lg text-sm transition-all ${
                        selectedCategory === cat
                          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          : "bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:border-zinc-600"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* 风格基调 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6">
                <h3 className="text-sm font-medium text-white mb-1">视频风格基调</h3>
                <p className="text-xs text-zinc-500 mb-4">可多选</p>
                <div className="grid grid-cols-3 gap-3">
                  {tones.map((tone) => (
                    <button
                      key={tone.id}
                      onClick={() => toggleTone(tone.id)}
                      className={`h-11 rounded-xl text-sm transition-all flex items-center justify-center gap-2 ${
                        selectedTones.includes(tone.id)
                          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          : "bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:border-zinc-600"
                      }`}
                    >
                      <span>{tone.icon}</span>
                      {tone.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 视觉抓手 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6">
                <h3 className="text-sm font-medium text-white mb-1">视觉抓手</h3>
                <p className="text-xs text-zinc-500 mb-4">用一句话描述你想要的视频画面</p>
                <textarea
                  value={visualHook}
                  onChange={(e) => setVisualHook(e.target.value)}
                  placeholder="什么样的东西，在什么场景，通过什么方式，展示什么？&#10;例如：一瓶精华液在梳妆台上，女性手指轻触瓶身，展示透明质地"
                  rows={4}
                  className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* 视频参数 */}
            <div className="space-y-6">
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6">
                <h3 className="text-sm font-medium text-white mb-4">视频参数</h3>

                {/* 比例 */}
                <div className="mb-5">
                  <label className="block text-xs text-zinc-500 mb-3">画面比例</label>
                  <div className="flex gap-3">
                    {[
                      { label: "9:16 竖屏", value: "9:16", icon: "📱" },
                      { label: "16:9 横屏", value: "16:9", icon: "🖥" },
                      { label: "1:1 方形", value: "1:1", icon: "⬜" },
                    ].map((ratio) => (
                      <button
                        key={ratio.value}
                        className="flex-1 h-11 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-sm text-zinc-400 hover:border-zinc-600 transition-all flex items-center justify-center gap-2 first:bg-indigo-500/10 first:text-indigo-400 first:border-indigo-500/20"
                      >
                        <span className="text-xs">{ratio.icon}</span>
                        {ratio.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 时长 */}
                <div className="mb-5">
                  <label className="block text-xs text-zinc-500 mb-3">视频时长</label>
                  <div className="flex gap-3">
                    {["5秒", "8秒", "10秒", "15秒"].map((d, i) => (
                      <button
                        key={d}
                        className={`flex-1 h-11 rounded-xl text-sm transition-all ${
                          i === 1
                            ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                            : "bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:border-zinc-600"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 模型选择 */}
                <div>
                  <label className="block text-xs text-zinc-500 mb-3">生成模型</label>
                  <div className="flex gap-3">
                    {[
                      { label: "Kling", tag: "快速" },
                      { label: "Sora2", tag: "高质量" },
                      { label: "Veo", tag: "真实感" },
                    ].map((m, i) => (
                      <button
                        key={m.label}
                        className={`flex-1 h-11 rounded-xl text-sm transition-all flex items-center justify-center gap-1.5 ${
                          i === 1
                            ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                            : "bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:border-zinc-600"
                        }`}
                      >
                        {m.label}
                        <span className="text-[10px] text-zinc-500">{m.tag}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 预估信息 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6">
                <h3 className="text-sm font-medium text-white mb-4">预估信息</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">预估生成时间</span>
                    <span className="text-sm text-zinc-300">约 45 秒</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">消耗积分</span>
                    <span className="text-sm text-zinc-300">10 积分</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">剩余积分</span>
                    <span className="text-sm text-indigo-400">240 积分</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(2)}
              className="h-10 px-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-xl transition-colors"
            >
              上一步
            </button>
            <div className="flex gap-3">
              <button
                onClick={() => router.push("/dashboard/editor")}
                className="h-10 px-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-xl transition-colors flex items-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                高级编辑
              </button>
              <button
                onClick={() => router.push("/dashboard/result")}
                className="h-10 px-6 bg-gradient-brand hover:opacity-90 text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                开始生成
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

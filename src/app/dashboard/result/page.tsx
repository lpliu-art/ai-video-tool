"use client";

import { useState, useEffect } from "react";

type Status = "generating" | "completed";

interface VideoResult {
  id: number;
  status: Status;
  progress: number;
  duration: string;
  resolution: string;
  model: string;
}

export default function ResultPage() {
  const [status, setStatus] = useState<Status>("generating");
  const [progress, setProgress] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(0);

  // 模拟生成进度
  useEffect(() => {
    if (status === "generating") {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setStatus("completed");
            clearInterval(timer);
            return 100;
          }
          return prev + Math.random() * 8 + 2;
        });
      }, 500);
      return () => clearInterval(timer);
    }
  }, [status]);

  const videos: VideoResult[] = [
    { id: 1, status: "completed", progress: 100, duration: "8s", resolution: "1080×1920", model: "Sora2" },
    { id: 2, status: "completed", progress: 100, duration: "8s", resolution: "1080×1920", model: "Sora2" },
    { id: 3, status: "completed", progress: 100, duration: "8s", resolution: "1080×1920", model: "Sora2" },
    { id: 4, status: "completed", progress: 100, duration: "8s", resolution: "1080×1920", model: "Sora2" },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-white mb-1">生成结果</h1>
          <p className="text-sm text-zinc-500">夏日防晒霜 - 海滩场景 · 美妆护肤</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-9 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-xl transition-colors flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            编辑提示词
          </button>
          <button className="h-9 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-xl transition-colors flex items-center gap-2">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            重新生成
          </button>
        </div>
      </div>

      {/* 生成中状态 */}
      {status === "generating" && (
        <div className="animate-fade-in mb-8">
          <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-8">
            <div className="flex flex-col items-center justify-center py-8">
              {/* 动画 */}
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
                <div
                  className="absolute inset-0 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"
                  style={{ animationDuration: "1.5s" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-semibold text-white">
                    {Math.min(Math.round(progress), 100)}%
                  </span>
                </div>
              </div>

              <h3 className="text-base font-medium text-white mb-2">视频生成中...</h3>
              <p className="text-sm text-zinc-500 mb-6">AI 正在为你创作营销视频，请稍候</p>

              {/* 进度条 */}
              <div className="w-full max-w-md">
                <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-zinc-500">提示词优化 → 画面生成 → 后处理</span>
                  <span className="text-xs text-zinc-400">预计剩余 {Math.max(0, Math.round((100 - progress) / 10 * 4))}s</span>
                </div>
              </div>

              {/* 生成步骤 */}
              <div className="mt-8 w-full max-w-md space-y-3">
                {[
                  { label: "提示词优化", done: progress > 15 },
                  { label: "画面帧生成", done: progress > 50 },
                  { label: "视频合成", done: progress > 75 },
                  { label: "字幕与音频", done: progress > 90 },
                ].map((step) => (
                  <div key={step.label} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      step.done
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-zinc-800 text-zinc-600"
                    }`}>
                      {step.done ? (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-zinc-600" />
                      )}
                    </div>
                    <span className={`text-sm ${step.done ? "text-zinc-300" : "text-zinc-600"}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 生成完成 */}
      {status === "completed" && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-3 gap-6">
            {/* 主预览区 */}
            <div className="col-span-2">
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl overflow-hidden">
                {/* 视频预览 */}
                <div className="aspect-[9/16] max-h-[520px] bg-gradient-to-br from-zinc-900 to-zinc-800 flex items-center justify-center relative mx-auto">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white/20 transition-colors">
                      <svg className="text-white ml-1" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                    <p className="text-sm text-zinc-400">方案 {selectedVideo + 1}</p>
                    <p className="text-xs text-zinc-600 mt-1">点击播放预览</p>
                  </div>

                  {/* 视频信息叠加层 */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/70 bg-white/10 px-2 py-0.5 rounded">8s</span>
                        <span className="text-xs text-white/70 bg-white/10 px-2 py-0.5 rounded">1080×1920</span>
                        <span className="text-xs text-white/70 bg-white/10 px-2 py-0.5 rounded">Sora2</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 候选方案切换 */}
                <div className="p-4 border-t border-zinc-800/60">
                  <div className="flex gap-3">
                    {videos.map((v, i) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVideo(i)}
                        className={`flex-1 aspect-[9/16] max-h-[100px] rounded-lg flex items-center justify-center transition-all ${
                          selectedVideo === i
                            ? "bg-indigo-500/10 border-2 border-indigo-500/30"
                            : "bg-zinc-800/50 border border-zinc-700/30 hover:border-zinc-600"
                        }`}
                      >
                        <div className="text-center">
                          <svg className={`mx-auto ${selectedVideo === i ? "text-indigo-400" : "text-zinc-600"}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                          <p className={`text-[10px] mt-1 ${selectedVideo === i ? "text-indigo-400" : "text-zinc-600"}`}>
                            方案 {i + 1}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 右侧操作面板 */}
            <div className="space-y-4">
              {/* 操作按钮 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5">
                <h3 className="text-sm font-medium text-white mb-4">导出视频</h3>
                <div className="space-y-3">
                  <button className="w-full h-10 bg-gradient-brand hover:opacity-90 text-white text-sm font-medium rounded-xl transition-all flex items-center justify-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    下载视频
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="h-9 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-xl transition-colors">
                      MP4 格式
                    </button>
                    <button className="h-9 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-xl transition-colors">
                      MOV 格式
                    </button>
                  </div>
                </div>
              </div>

              {/* 视频信息 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5">
                <h3 className="text-sm font-medium text-white mb-4">视频信息</h3>
                <div className="space-y-3">
                  {[
                    { label: "时长", value: "8 秒" },
                    { label: "分辨率", value: "1080 × 1920" },
                    { label: "画面比例", value: "9:16 竖屏" },
                    { label: "生成模型", value: "Sora2" },
                    { label: "生成耗时", value: "42 秒" },
                    { label: "消耗积分", value: "10 积分" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">{item.label}</span>
                      <span className="text-xs text-zinc-300">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 品质评分 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5">
                <h3 className="text-sm font-medium text-white mb-4">品质评分</h3>
                <div className="space-y-3">
                  {[
                    { label: "画面质量", score: 4.2, color: "bg-emerald-500" },
                    { label: "产品呈现", score: 4.5, color: "bg-indigo-500" },
                    { label: "动作流畅", score: 3.8, color: "bg-amber-500" },
                    { label: "视觉真实感", score: 4.0, color: "bg-violet-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-zinc-500">{item.label}</span>
                        <span className="text-xs text-zinc-300">{item.score}/5</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full`}
                          style={{ width: `${(item.score / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 快捷操作 */}
              <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5">
                <h3 className="text-sm font-medium text-white mb-4">更多操作</h3>
                <div className="grid grid-cols-2 gap-2">
                  <button className="h-9 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 4 23 10 17 10" />
                      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                    </svg>
                    重新生成
                  </button>
                  <button className="h-9 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                    微调参数
                  </button>
                  <button className="h-9 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                      <polyline points="16 6 12 2 8 6" />
                      <line x1="12" y1="2" x2="12" y2="15" />
                    </svg>
                    分享链接
                  </button>
                  <button className="h-9 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                    </svg>
                    收藏
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";

type ViewMode = "grid" | "list";
type FilterStatus = "all" | "completed" | "generating" | "failed";

const historyItems = [
  {
    id: 1,
    name: "夏日防晒霜 - 海滩场景",
    category: "美妆护肤",
    status: "completed" as const,
    model: "Sora2",
    duration: "8s",
    ratio: "9:16",
    tone: "时尚 + 写实",
    createdAt: "2026-02-12 14:30",
    thumbnail: "from-cyan-500/20 to-blue-500/20",
    cost: 10,
  },
  {
    id: 2,
    name: "蓝牙耳机 - 运动场景",
    category: "3C数码",
    status: "completed" as const,
    model: "Kling",
    duration: "10s",
    ratio: "9:16",
    tone: "专业",
    createdAt: "2026-02-12 10:15",
    thumbnail: "from-violet-500/20 to-purple-500/20",
    cost: 12,
  },
  {
    id: 3,
    name: "手工咖啡 - 慢生活",
    category: "食品饮料",
    status: "generating" as const,
    model: "Sora2",
    duration: "15s",
    ratio: "16:9",
    tone: "解压 + 写实",
    createdAt: "2026-02-12 09:45",
    thumbnail: "from-amber-500/20 to-orange-500/20",
    cost: 15,
  },
  {
    id: 4,
    name: "运动卫衣 - 都市街拍",
    category: "服装配饰",
    status: "completed" as const,
    model: "Veo",
    duration: "8s",
    ratio: "9:16",
    tone: "时尚",
    createdAt: "2026-02-11 16:20",
    thumbnail: "from-rose-500/20 to-pink-500/20",
    cost: 10,
  },
  {
    id: 5,
    name: "补水面膜 - 居家场景",
    category: "美妆护肤",
    status: "completed" as const,
    model: "Sora2",
    duration: "8s",
    ratio: "9:16",
    tone: "写实 + 解压",
    createdAt: "2026-02-11 11:00",
    thumbnail: "from-emerald-500/20 to-teal-500/20",
    cost: 10,
  },
  {
    id: 6,
    name: "智能手表 - 办公场景",
    category: "3C数码",
    status: "failed" as const,
    model: "Kling",
    duration: "10s",
    ratio: "9:16",
    tone: "专业 + 高端",
    createdAt: "2026-02-10 15:30",
    thumbnail: "from-gray-500/20 to-zinc-500/20",
    cost: 0,
  },
  {
    id: 7,
    name: "有机果汁 - 户外野餐",
    category: "食品饮料",
    status: "completed" as const,
    model: "Veo",
    duration: "8s",
    ratio: "1:1",
    tone: "写实",
    createdAt: "2026-02-10 09:00",
    thumbnail: "from-lime-500/20 to-green-500/20",
    cost: 10,
  },
  {
    id: 8,
    name: "香薰蜡烛 - 浴室氛围",
    category: "家居日用",
    status: "completed" as const,
    model: "Sora2",
    duration: "10s",
    ratio: "9:16",
    tone: "解压 + 高端",
    createdAt: "2026-02-09 20:00",
    thumbnail: "from-orange-500/20 to-yellow-500/20",
    cost: 12,
  },
];

export default function HistoryPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = historyItems.filter((item) => {
    if (filterStatus !== "all" && item.status !== filterStatus) return false;
    if (searchQuery && !item.name.includes(searchQuery) && !item.category.includes(searchQuery)) return false;
    return true;
  });

  const statusConfig = {
    completed: { label: "已完成", color: "text-emerald-400", dot: "bg-emerald-400" },
    generating: { label: "生成中", color: "text-amber-400", dot: "bg-amber-400" },
    failed: { label: "失败", color: "text-red-400", dot: "bg-red-400" },
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* 标题 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-white mb-1">历史记录</h1>
          <p className="text-sm text-zinc-500">共 {historyItems.length} 条生成记录</p>
        </div>
        <div className="flex items-center gap-3">
          {/* 搜索 */}
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="搜索项目..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-56 h-9 pl-9 pr-4 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-700 transition-all"
            />
          </div>

          {/* 视图切换 */}
          <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode("grid")}
              className={`w-8 h-8 rounded-md flex items-center justify-center transition-all ${
                viewMode === "grid" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`w-8 h-8 rounded-md flex items-center justify-center transition-all ${
                viewMode === "list" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 筛选标签 */}
      <div className="flex gap-2 mb-6">
        {[
          { id: "all" as FilterStatus, label: "全部", count: historyItems.length },
          { id: "completed" as FilterStatus, label: "已完成", count: historyItems.filter((i) => i.status === "completed").length },
          { id: "generating" as FilterStatus, label: "生成中", count: historyItems.filter((i) => i.status === "generating").length },
          { id: "failed" as FilterStatus, label: "失败", count: historyItems.filter((i) => i.status === "failed").length },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterStatus(f.id)}
            className={`h-8 px-3 rounded-lg text-xs transition-all flex items-center gap-1.5 ${
              filterStatus === f.id
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                : "bg-zinc-900 text-zinc-500 border border-zinc-800 hover:border-zinc-700"
            }`}
          >
            {f.label}
            <span className={`text-[10px] ${filterStatus === f.id ? "text-indigo-400/60" : "text-zinc-600"}`}>
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* 网格视图 */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl overflow-hidden hover:border-zinc-700/60 transition-all cursor-pointer group"
            >
              {/* 缩略图 */}
              <div className={`aspect-[9/16] max-h-[200px] bg-gradient-to-br ${item.thumbnail} flex items-center justify-center relative`}>
                <svg className="text-white/30 group-hover:text-white/50 transition-colors" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                <div className="absolute top-2 right-2">
                  <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-md bg-black/40 ${statusConfig[item.status].color}`}>
                    <span className={`w-1 h-1 rounded-full ${statusConfig[item.status].dot} ${item.status === "generating" ? "animate-pulse" : ""}`} />
                    {statusConfig[item.status].label}
                  </span>
                </div>
                <div className="absolute bottom-2 left-2 flex gap-1">
                  <span className="text-[10px] text-white/70 bg-black/40 px-1.5 py-0.5 rounded">{item.duration}</span>
                  <span className="text-[10px] text-white/70 bg-black/40 px-1.5 py-0.5 rounded">{item.model}</span>
                </div>
              </div>

              {/* 信息 */}
              <div className="p-3">
                <h3 className="text-sm text-zinc-200 truncate group-hover:text-white transition-colors">{item.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] text-zinc-500">{item.category}</span>
                  <span className="text-[11px] text-zinc-600">{item.createdAt.split(" ")[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 列表视图 */}
      {viewMode === "list" && (
        <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl overflow-hidden">
          {/* 表头 */}
          <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-zinc-800/60 text-xs text-zinc-500">
            <div className="col-span-4">项目名称</div>
            <div className="col-span-1">品类</div>
            <div className="col-span-1">状态</div>
            <div className="col-span-1">模型</div>
            <div className="col-span-1">时长</div>
            <div className="col-span-1">风格</div>
            <div className="col-span-1">积分</div>
            <div className="col-span-2">创建时间</div>
          </div>

          {/* 列表项 */}
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-4 px-5 py-3.5 border-b border-zinc-800/30 hover:bg-zinc-800/20 transition-colors cursor-pointer items-center"
            >
              <div className="col-span-4 flex items-center gap-3">
                <div className={`w-10 h-7 rounded-md bg-gradient-to-br ${item.thumbnail} flex items-center justify-center flex-shrink-0`}>
                  <svg className="text-white/40" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <span className="text-sm text-zinc-200 truncate">{item.name}</span>
              </div>
              <div className="col-span-1 text-xs text-zinc-500">{item.category}</div>
              <div className="col-span-1">
                <span className={`flex items-center gap-1 text-xs ${statusConfig[item.status].color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${statusConfig[item.status].dot} ${item.status === "generating" ? "animate-pulse" : ""}`} />
                  {statusConfig[item.status].label}
                </span>
              </div>
              <div className="col-span-1 text-xs text-zinc-400">{item.model}</div>
              <div className="col-span-1 text-xs text-zinc-400">{item.duration}</div>
              <div className="col-span-1 text-xs text-zinc-500">{item.tone}</div>
              <div className="col-span-1 text-xs text-zinc-400">{item.cost > 0 ? `${item.cost}` : "-"}</div>
              <div className="col-span-2 text-xs text-zinc-500">{item.createdAt}</div>
            </div>
          ))}
        </div>
      )}

      {/* 空状态 */}
      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <svg className="mx-auto text-zinc-700 mb-4" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
          <p className="text-sm text-zinc-500">没有找到匹配的记录</p>
        </div>
      )}
    </div>
  );
}

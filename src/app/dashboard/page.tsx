"use client";

import Link from "next/link";

const quickActions = [
  {
    title: "产品图生成视频",
    desc: "上传白底产品图，AI 自动生成营销短视频",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
    href: "/dashboard/create",
    gradient: "from-indigo-500/20 to-violet-500/20",
    iconColor: "text-indigo-400",
  },
  {
    title: "参考视频生成",
    desc: "参考爆款视频风格，生成同款产品营销视频",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    href: "/dashboard/create",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
  },
  {
    title: "品类模板",
    desc: "选择品类模板，一键生成专业营销视频",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    href: "/dashboard/editor",
    gradient: "from-amber-500/20 to-orange-500/20",
    iconColor: "text-amber-400",
  },
];

const stats = [
  { label: "本月生成", value: "12", unit: "个视频" },
  { label: "总生成量", value: "86", unit: "个视频" },
  { label: "模板使用", value: "5", unit: "个品类" },
  { label: "平均用时", value: "45", unit: "秒" },
];

const recentProjects = [
  {
    id: 1,
    name: "夏日防晒霜 - 海滩场景",
    category: "美妆护肤",
    status: "completed",
    time: "2小时前",
    thumbnail: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
  },
  {
    id: 2,
    name: "蓝牙耳机 - 运动场景",
    category: "3C数码",
    status: "completed",
    time: "5小时前",
    thumbnail: "bg-gradient-to-br from-violet-500/20 to-purple-500/20",
  },
  {
    id: 3,
    name: "手工咖啡 - 慢生活",
    category: "食品饮料",
    status: "generating",
    time: "刚刚",
    thumbnail: "bg-gradient-to-br from-amber-500/20 to-orange-500/20",
  },
  {
    id: 4,
    name: "运动卫衣 - 都市街拍",
    category: "服装配饰",
    status: "completed",
    time: "1天前",
    thumbnail: "bg-gradient-to-br from-rose-500/20 to-pink-500/20",
  },
];

const categoryTemplates = [
  { name: "美妆护肤", count: 12, color: "from-pink-500 to-rose-500" },
  { name: "服装配饰", count: 8, color: "from-indigo-500 to-blue-500" },
  { name: "食品饮料", count: 10, color: "from-amber-500 to-orange-500" },
  { name: "3C 数码", count: 6, color: "from-emerald-500 to-teal-500" },
  { name: "家居日用", count: 5, color: "from-violet-500 to-purple-500" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* 欢迎区域 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white mb-1">欢迎回来</h1>
          <p className="text-sm text-zinc-500">开始创建你的下一个爆款视频</p>
        </div>
        <Link
          href="/dashboard/create"
          className="h-10 px-5 bg-gradient-brand hover:opacity-90 text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          新建项目
        </Link>
      </div>

      {/* 数据概览 */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5 hover:border-zinc-700/60 transition-colors"
          >
            <p className="text-xs text-zinc-500 mb-2">{stat.label}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-semibold text-white">{stat.value}</span>
              <span className="text-xs text-zinc-500">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 快速操作 */}
      <div>
        <h2 className="text-base font-medium text-white mb-4">快速开始</h2>
        <div className="grid grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className="group bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6 hover:border-zinc-700/60 transition-all hover:translate-y-[-2px]"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center ${action.iconColor} mb-4`}>
                {action.icon}
              </div>
              <h3 className="text-sm font-medium text-white mb-1.5 group-hover:text-indigo-300 transition-colors">{action.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">{action.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* 最近项目 */}
        <div className="col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-medium text-white">最近项目</h2>
            <Link href="/dashboard/history" className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors">
              查看全部 →
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-4 hover:border-zinc-700/60 transition-all cursor-pointer group"
              >
                <div className={`w-16 h-10 rounded-lg ${project.thumbnail} flex items-center justify-center flex-shrink-0`}>
                  <svg className="text-white/40" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm text-white truncate group-hover:text-indigo-300 transition-colors">{project.name}</h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{project.category}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  {project.status === "generating" ? (
                    <span className="flex items-center gap-1.5 text-xs text-amber-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      生成中
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      已完成
                    </span>
                  )}
                  <span className="text-xs text-zinc-600">{project.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 品类模板 */}
        <div>
          <h2 className="text-base font-medium text-white mb-4">品类模板</h2>
          <div className="space-y-3">
            {categoryTemplates.map((cat) => (
              <div
                key={cat.name}
                className="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-3 hover:border-zinc-700/60 transition-all cursor-pointer group"
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cat.color} opacity-80 flex-shrink-0`} />
                <div className="flex-1">
                  <h3 className="text-sm text-zinc-200 group-hover:text-white transition-colors">{cat.name}</h3>
                  <p className="text-xs text-zinc-600">{cat.count} 个模板</p>
                </div>
                <svg className="text-zinc-600 group-hover:text-zinc-400 transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

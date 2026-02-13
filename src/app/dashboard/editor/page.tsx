"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type TabId = "core" | "visual" | "character" | "action" | "audio";

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: "core", label: "核心策略", icon: "🎯" },
  { id: "visual", label: "视觉基调", icon: "🎨" },
  { id: "character", label: "角色风格", icon: "👤" },
  { id: "action", label: "动作时间轴", icon: "🎬" },
  { id: "audio", label: "音频设定", icon: "🎵" },
];

export default function EditorPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("core");
  const [mode, setMode] = useState<"simple" | "expert">("simple");
  const [previewText, setPreviewText] = useState(buildPreview());

  function buildPreview() {
    return `[核心策略]
视频基调: 时尚 + 写实
视觉抓手: 一位年轻女性在浴室镜前，用手轻拍面霜，展示产品水润质地

[维度一 - 基础设定]
片段时长: 8s
画面比例: 9:16
成像质感: 手机随拍感
运镜: 由远景缓慢推至面部特写
构图: 三分法，人物偏右
光影: 浴室自然光 + 镜面反射柔光
场景: 现代简约浴室，台面有日常洗漱用品

[维度二 - 角色及风格]
人种: 亚洲
性别: 女
年龄: 22-28岁
发型发色: 黑色长发，随意扎起的丸子头
面部特征: 自然妆感，略有雀斑
着装: 白色浴袍
产品植入: 右手持面霜瓶，左手指腹蘸取
物理交互: 轻拍面部，产品在脸颊产生光泽

[维度三 - 视觉真实感]
- 镜面有轻微水汽
- 台面略有凌乱
- 皮肤保留毛孔和真实纹理

[维度四 - 动作时间轴]
第一段 (0-3s): 开场吸睛
  动作: 面对镜头微笑，拿起产品
  镜头: 轻微手持晃动，缓慢推进

第二段 (3-8s): 产品展示
  动作: 打开瓶盖，指腹蘸取，轻拍脸颊
  镜头: 推至面部特写

[维度五 - 音频]
环境声: 安静浴室，轻微水滴声
情绪: 轻松愉悦
BGM: 轻快音乐渐入 + ASMR声效`;
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* 顶部 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-white mb-1">提示词编辑器</h1>
          <p className="text-sm text-zinc-500">结构化编辑视频生成提示词，精细控制每一个维度</p>
        </div>
        <div className="flex items-center gap-3">
          {/* 模式切换 */}
          <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button
              onClick={() => setMode("simple")}
              className={`px-3 py-1.5 rounded-md text-xs transition-all ${
                mode === "simple" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              新手模式
            </button>
            <button
              onClick={() => setMode("expert")}
              className={`px-3 py-1.5 rounded-md text-xs transition-all ${
                mode === "expert" ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              专家模式
            </button>
          </div>
          {/* 品类选择 */}
          <select className="h-9 px-3 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300 focus:outline-none focus:border-zinc-700 appearance-none cursor-pointer">
            <option>美妆护肤</option>
            <option>服装配饰</option>
            <option>食品饮料</option>
            <option>3C数码</option>
            <option>家居日用</option>
          </select>
        </div>
      </div>

      <div className="flex gap-6 h-[calc(100vh-180px)]">
        {/* 左侧参数面板 */}
        <div className="w-[420px] flex-shrink-0 flex flex-col">
          {/* Tab 导航 */}
          <div className="flex gap-1 bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-1 mb-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 rounded-lg text-xs transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === tab.id
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* 参数内容 */}
          <div className="flex-1 overflow-y-auto bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5 space-y-5">
            {activeTab === "core" && <CorePanel />}
            {activeTab === "visual" && <VisualPanel mode={mode} />}
            {activeTab === "character" && <CharacterPanel />}
            {activeTab === "action" && <ActionPanel />}
            {activeTab === "audio" && <AudioPanel />}
          </div>
        </div>

        {/* 右侧预览 */}
        <div className="flex-1 flex flex-col">
          {/* 预览标签 */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-white">提示词预览</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                实时同步
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button className="h-8 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs rounded-lg transition-colors flex items-center gap-1.5">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                复制
              </button>
              <button className="h-8 px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs rounded-lg transition-colors">
                恢复默认
              </button>
            </div>
          </div>

          {/* 提示词文本 */}
          <div className="flex-1 bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5 overflow-y-auto mb-4">
            <pre className="text-sm text-zinc-300 font-mono leading-relaxed whitespace-pre-wrap">
              {previewText}
            </pre>
          </div>

          {/* 效果参考 */}
          <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5">
            <h3 className="text-xs text-zinc-500 mb-3">参考效果预览</h3>
            <div className="flex gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`flex-1 aspect-[9/16] rounded-xl flex items-center justify-center ${
                    i === 1
                      ? "bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-2 border-indigo-500/20"
                      : "bg-zinc-800/50 border border-zinc-700/30"
                  }`}
                >
                  <div className="text-center">
                    <svg className="mx-auto text-zinc-600 mb-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    <p className="text-[10px] text-zinc-600">方案 {i}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-0 left-60 right-0 h-16 bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-800/60 flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-500">预估生成时间: <span className="text-zinc-300">约 45 秒</span></span>
          <span className="text-xs text-zinc-500">消耗积分: <span className="text-zinc-300">10</span></span>
        </div>
        <div className="flex items-center gap-3">
          <button className="h-9 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-xl transition-colors">
            保存为模板
          </button>
          <button
            onClick={() => router.push("/dashboard/result")}
            className="h-9 px-6 bg-gradient-brand hover:opacity-90 text-white text-sm font-medium rounded-xl transition-all flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            生成视频
          </button>
        </div>
      </div>
    </div>
  );
}

/* ====== 子面板组件 ====== */

function CorePanel() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <label className="block text-xs text-zinc-400 mb-2 font-medium">视频基调</label>
        <p className="text-[11px] text-zinc-600 mb-3">选择整体风格，可多选组合</p>
        <div className="grid grid-cols-3 gap-2">
          {["专业", "写实", "解压", "时尚", "趣味", "高端"].map((t, i) => (
            <button
              key={t}
              className={`h-9 rounded-lg text-xs transition-all ${
                i === 1 || i === 3
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  : "bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:border-zinc-600"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-2 font-medium">视觉抓手</label>
        <p className="text-[11px] text-zinc-600 mb-3">开场一句话描述：什么东西、什么场景、什么方式、展示什么</p>
        <textarea
          defaultValue="一位年轻女性在浴室镜前，用手轻拍面霜，展示产品水润质地"
          rows={3}
          className="w-full px-3 py-2.5 bg-zinc-800/50 border border-zinc-700/50 rounded-xl text-sm text-zinc-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all resize-none"
        />
      </div>

      <div>
        <label className="block text-xs text-zinc-400 mb-2 font-medium">选用模型</label>
        <div className="flex gap-2">
          {[
            { name: "Kling", tag: "快速", active: false },
            { name: "Sora2", tag: "高质量", active: true },
            { name: "Veo", tag: "真实感", active: false },
          ].map((m) => (
            <button
              key={m.name}
              className={`flex-1 h-10 rounded-xl text-xs transition-all flex items-center justify-center gap-1 ${
                m.active
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  : "bg-zinc-800/50 text-zinc-400 border border-zinc-700/50 hover:border-zinc-600"
              }`}
            >
              {m.name}
              <span className="text-[10px] text-zinc-500">{m.tag}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function VisualPanel({ mode }: { mode: string }) {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* 规格参数 */}
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-indigo-500 rounded-full" />
          规格参数
        </h4>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">片段时长</label>
            <select className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
              <option>5 秒</option>
              <option selected>8 秒</option>
              <option>10 秒</option>
              <option>15 秒</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">画面比例</label>
            <select className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
              <option>9:16 竖屏</option>
              <option>16:9 横屏</option>
              <option>1:1 方形</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">成像质感</label>
            <select className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
              <option>手机随拍感</option>
              <option>电影感</option>
              <option>广告大片</option>
              <option>自然纪实</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">视觉来源</label>
            <select className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
              <option>AI 生成</option>
              <option>素材混合</option>
            </select>
          </div>
        </div>
      </div>

      {/* 摄影机语言 */}
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-violet-500 rounded-full" />
          摄影机语言
        </h4>
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">运镜方式</label>
            <div className="flex flex-wrap gap-2">
              {["推拉", "摇移", "跟拍", "固定", "手持晃动", "环绕"].map((l, i) => (
                <button
                  key={l}
                  className={`h-7 px-3 rounded-md text-[11px] transition-all ${
                    i === 0
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50 hover:border-zinc-600"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">构图逻辑</label>
            <div className="flex flex-wrap gap-2">
              {["三分法", "居中", "对角线", "框架式"].map((c, i) => (
                <button
                  key={c}
                  className={`h-7 px-3 rounded-md text-[11px] transition-all ${
                    i === 0
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50 hover:border-zinc-600"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">光影</label>
            <input
              type="text"
              defaultValue="浴室自然光 + 镜面反射柔光"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* 场景 - 专家模式才显示更多 */}
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-emerald-500 rounded-full" />
          场景
        </h4>
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">空间叙事</label>
            <input
              type="text"
              defaultValue="现代简约浴室"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">环境写实细节</label>
            <input
              type="text"
              defaultValue="台面有日常洗漱用品（牙刷、毛巾、几支化妆刷）"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {mode === "expert" && (
        <div className="pt-4 border-t border-zinc-800/60">
          <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
            <span className="w-1 h-3 bg-amber-500 rounded-full" />
            视觉真实感规则
          </h4>
          <div className="space-y-2">
            {[
              { label: "拒绝空旷场景", checked: true },
              { label: "允许自然阴影", checked: true },
              { label: "保留皮肤真实纹理", checked: true },
              { label: "禁止屏幕叠加层", checked: true },
              { label: "禁止 360 度旋转", checked: true },
              { label: "禁止过度磨皮", checked: true },
            ].map((rule) => (
              <label key={rule.label} className="flex items-center gap-2.5 text-xs text-zinc-400 cursor-pointer hover:text-zinc-300 transition-colors">
                <input
                  type="checkbox"
                  defaultChecked={rule.checked}
                  className="w-3.5 h-3.5 rounded border-zinc-600 bg-zinc-800 text-indigo-500 focus:ring-0"
                />
                {rule.label}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CharacterPanel() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-indigo-500 rounded-full" />
          人物形象
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">必填</span>
        </h4>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1.5">人种</label>
              <select className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
                <option>亚洲</option>
                <option>欧美</option>
                <option>非裔</option>
                <option>拉丁裔</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1.5">性别</label>
              <select className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
                <option>女</option>
                <option>男</option>
                <option>不限</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">年龄段</label>
            <div className="flex gap-2">
              {["18-22", "22-28", "28-35", "35-45", "45+"].map((a, i) => (
                <button
                  key={a}
                  className={`flex-1 h-8 rounded-lg text-[11px] transition-all ${
                    i === 1
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50 hover:border-zinc-600"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">发型发色</label>
            <input
              type="text"
              defaultValue="黑色长发，随意扎起的丸子头"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">面部特征</label>
            <input
              type="text"
              defaultValue="自然妆感，略有雀斑"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">其他特征</label>
            <input
              type="text"
              placeholder="体型、气质等（可选）"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-violet-500 rounded-full" />
          服化道细节
        </h4>
        <div>
          <label className="block text-[11px] text-zinc-500 mb-1.5">着装</label>
          <input
            type="text"
            defaultValue="白色浴袍"
            className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
          />
        </div>
      </div>

      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-emerald-500 rounded-full" />
          产品植入
        </h4>
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">产品本体呈现</label>
            <input
              type="text"
              defaultValue="右手持面霜瓶，左手指腹蘸取"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">物理交互</label>
            <input
              type="text"
              defaultValue="轻拍面部，产品在脸颊产生光泽"
              className="w-full h-9 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionPanel() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <h4 className="text-xs text-zinc-400 font-medium">时间轴分段</h4>
        <button className="text-[11px] text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          添加段落
        </button>
      </div>

      {/* 第一段 */}
      <div className="timeline-track">
        <div className="timeline-dot" style={{ top: "4px" }} />
        <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-indigo-400">第一段</span>
            <span className="text-[10px] text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">0 - 3s</span>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">表达核心</label>
            <input
              type="text"
              defaultValue="吸引注意力"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">开场动作</label>
            <input
              type="text"
              defaultValue="面对镜头微笑，拿起产品"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">微动作</label>
            <input
              type="text"
              defaultValue="眨眼、偏头"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">镜头动态</label>
            <input
              type="text"
              defaultValue="轻微手持晃动，缓慢推进"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* 第二段 */}
      <div className="timeline-track">
        <div className="timeline-dot" style={{ top: "4px" }} />
        <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-violet-400">第二段</span>
            <span className="text-[10px] text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">3 - 8s</span>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">表达核心</label>
            <input
              type="text"
              defaultValue="展示产品使用效果"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">交互动作</label>
            <input
              type="text"
              defaultValue="打开瓶盖，指腹蘸取，轻拍脸颊"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">微动作</label>
            <input
              type="text"
              defaultValue="轻闭双眼感受产品，嘴角微微上扬"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">镜头动态</label>
            <input
              type="text"
              defaultValue="推至面部特写，展示产品光泽"
              className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function AudioPanel() {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* 全局音频 */}
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-indigo-500 rounded-full" />
          全局音频设定
        </h4>
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">环境声基调</label>
            <div className="flex flex-wrap gap-2">
              {["安静室内", "咖啡厅", "户外自然", "都市街头", "无"].map((s, i) => (
                <button
                  key={s}
                  className={`h-7 px-3 rounded-md text-[11px] transition-all ${
                    i === 0
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50 hover:border-zinc-600"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[11px] text-zinc-500 mb-1.5">主角情绪</label>
            <div className="flex flex-wrap gap-2">
              {["轻松愉悦", "自信从容", "活力四射", "安静专注", "性感魅惑"].map((s, i) => (
                <button
                  key={s}
                  className={`h-7 px-3 rounded-md text-[11px] transition-all ${
                    i === 0
                      ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50 hover:border-zinc-600"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 分段音频 */}
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-violet-500 rounded-full" />
          分段音频
        </h4>

        <div className="space-y-3">
          {/* 第一段 */}
          <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-indigo-400">第一段</span>
              <span className="text-[10px] text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">0 - 3s</span>
            </div>
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1.5">环境声</label>
              <input
                type="text"
                defaultValue="安静浴室，轻微水滴声"
                className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1.5">主角声音</label>
              <select className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
                <option>静音</option>
                <option>旁白</option>
                <option>对话</option>
              </select>
            </div>
          </div>

          {/* 第二段 */}
          <div className="bg-zinc-800/30 border border-zinc-700/30 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-violet-400">第二段</span>
              <span className="text-[10px] text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">3 - 8s</span>
            </div>
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1.5">环境声</label>
              <input
                type="text"
                defaultValue="轻快背景音乐"
                className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] text-zinc-500 mb-1.5">主角声音</label>
              <select className="w-full h-8 px-3 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-xs text-zinc-300 focus:outline-none appearance-none cursor-pointer">
                <option>静音</option>
                <option selected>旁白</option>
                <option>对话</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* BGM */}
      <div>
        <h4 className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
          <span className="w-1 h-3 bg-emerald-500 rounded-full" />
          背景音乐
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {["轻快流行", "舒缓钢琴", "电子节拍", "无 BGM"].map((m, i) => (
            <button
              key={m}
              className={`h-9 rounded-lg text-[11px] transition-all ${
                i === 0
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                  : "bg-zinc-800/50 text-zinc-500 border border-zinc-700/50 hover:border-zinc-600"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

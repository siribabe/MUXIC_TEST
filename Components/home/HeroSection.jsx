import React from "react";
import { Sparkles, Music, WifiOff } from "lucide-react";

export default function HeroSection({ user, isOfflineMode = false }) {
  return (
    <div className="relative px-4 py-8 mb-6">
      {/* 装饰性背景元素 */}
      <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-pink-400/20 blur-xl"></div>
      <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-purple-400/20 blur-xl"></div>
      
      {/* 主要内容 */}
      <div className={`relative glass-effect rounded-3xl p-6 ${
        isOfflineMode ? 'bg-orange-500/20 border-orange-500/30' : ''
      }`}>
        {/* Logo和品牌 */}
        <div className="flex items-center justify-center mb-6">
          <div className={`p-3 rounded-2xl mr-4 ${
            isOfflineMode ? 'bg-orange-500/30' : 'primary-gradient'
          }`}>
            {isOfflineMode ? (
              <WifiOff className="w-8 h-8 text-orange-300" />
            ) : (
              <Music className="w-8 h-8 text-white" />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">muxic</h1>
            <p className={`text-sm ${
              isOfflineMode ? 'text-orange-200' : 'text-pink-200'
            }`}>
              {isOfflineMode ? '离线票务模式' : '你的专属音乐票务平台'}
            </p>
          </div>
        </div>

        {/* 欢迎信息 */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Sparkles className="w-5 h-5 text-yellow-300 mr-2" />
            <span className="text-white/90">
              {user ? `欢迎回来，${user.full_name || '用户'}` : "欢迎来到 muxic"}
            </span>
            <Sparkles className="w-5 h-5 text-yellow-300 ml-2" />
          </div>
          <p className="text-white/70 text-sm">
            {isOfflineMode 
              ? '离线模式 - 查看已缓存的票券信息' 
              : '发现精彩演出，轻松购票入场'
            }
          </p>
        </div>

        {/* 快速统计 */}
        {!isOfflineMode && (
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">100+</div>
              <div className="text-white/70 text-xs">精彩演出</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">50K+</div>
              <div className="text-white/70 text-xs">满意用户</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">98%</div>
              <div className="text-white/70 text-xs">好评率</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
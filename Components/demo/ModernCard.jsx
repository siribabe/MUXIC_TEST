import React from 'react';
import { Heart, Star, MapPin, Calendar } from 'lucide-react';

export default function ModernCard({ event }) {
  return (
    <div className="app-card group cursor-pointer">
      {/* 卡片头部 - 带渐变和图片 */}
      <div className="relative h-48 -m-6 mb-4 rounded-t-3xl overflow-hidden">
        {/* 背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        {/* 装饰性元素 */}
        <div className="absolute top-4 left-4 w-16 h-16 bg-white/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-8 right-8 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        
        {/* 顶部操作栏 */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <div className="bg-black/30 backdrop-blur-xl rounded-full px-3 py-1">
            <span className="text-white text-xs font-medium">热门活动</span>
          </div>
          <button className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center hover:bg-white/30 transition-all">
            <Heart className="w-5 h-5 text-white" />
          </button>
        </div>
        
        {/* 中心内容 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-4 floating">
              <span className="text-3xl font-bold text-white">音</span>
            </div>
            <h3 className="text-white font-bold text-lg px-4">{event?.title || "现代音乐会"}</h3>
          </div>
        </div>
        
        {/* 底部价格 */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div>
            <div className="text-3xl font-bold text-white">¥288</div>
            <div className="text-white/80 text-sm">起</div>
          </div>
          <div className="flex items-center bg-black/30 backdrop-blur-xl rounded-full px-3 py-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
            <span className="text-white text-sm font-medium">4.8</span>
          </div>
        </div>
      </div>
      
      {/* 卡片内容 */}
      <div className="space-y-4">
        {/* 信息行 */}
        <div className="space-y-3">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mr-3">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-medium">今晚 20:00</div>
              <div className="text-white/60 text-sm">2024年1月15日</div>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-3">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-medium">国家大剧院</div>
              <div className="text-white/60 text-sm">北京市西城区</div>
            </div>
          </div>
        </div>
        
        {/* 操作按钮 */}
        <div className="flex space-x-3 pt-2">
          <button className="app-button-primary flex-1">
            立即购买
          </button>
          <button className="app-button-secondary w-12 h-12 !p-0 flex items-center justify-center">
            <Heart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from "react";
import { Event, User } from "@/Entities/all.js";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils/index.js";
import { 
  Calendar, MapPin, Users, Search, TrendingUp, Music, 
  Mic, Play, Heart, Star, Flame, Clock
} from "lucide-react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import EventCard from "@/Components/events/EventCard.jsx";
import ModernCard from "@/Components/demo/ModernCard.jsx";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  // 检查是否为离线模式
  const isOfflineMode = sessionStorage.getItem('offline_mode') === 'true';

  // 活动分类
  const categories = [
    { id: "all", name: "全部", icon: Music, color: "from-purple-500 to-pink-500" },
    { id: "concert", name: "演唱会", icon: Mic, color: "from-red-500 to-orange-500" },
    { id: "theater", name: "话剧", icon: Play, color: "from-blue-500 to-cyan-500" },
    { id: "festival", name: "音乐节", icon: Music, color: "from-green-500 to-teal-500" }
  ];

  const loadData = useCallback(async () => {
    try {
      if (isOfflineMode) {
        const offlineUser = sessionStorage.getItem('offline_user');
        if (offlineUser) {
          setUser(JSON.parse(offlineUser));
        }
        setEvents([]);
      } else {
        const userData = await User.me();
        
        if (!userData) {
          window.location.href = createPageUrl("Auth");
          return;
        }
        
        const eventsData = await Event.filter({ status: "on_sale" }, '-date');
        
        // 检查是否为第一个用户，自动设为管理员
        try {
          const allUsers = await User.list();
          if (allUsers.length === 1 && !userData.is_admin) {
            await User.updateMyUserData({ is_admin: true });
            userData.is_admin = true;
          }
        } catch (error) {
          console.error("检查管理员状态失败", error);
        }
        
        setUser(userData);
        setEvents(eventsData);
        setFilteredEvents(eventsData);
      }
    } catch (error) {
      console.error("加载数据失败:", error);
      if (!isOfflineMode) {
        window.location.href = createPageUrl("Auth");
      }
    } finally {
      setLoading(false);
    }
  }, [isOfflineMode]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // 监听页面焦点事件，当用户从管理页面返回时重新加载数据
  useEffect(() => {
    const handleFocus = () => {
      if (!document.hidden) {
        loadData();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
    };
  }, [loadData]);

  // 搜索和筛选
  useEffect(() => {
    let filtered = events;
    
    // 按分类筛选
    if (selectedCategory !== "all") {
      filtered = filtered.filter(event => 
        event.category === selectedCategory || 
        event.title.toLowerCase().includes(selectedCategory)
      );
    }
    
    // 按搜索词筛选
    if (searchQuery) {
      filtered = filtered.filter(event =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.venue.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredEvents(filtered);
  }, [events, searchQuery, selectedCategory]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/70">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* 顶部欢迎区域 */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-500"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative p-6 pt-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">
                {isOfflineMode ? "离线模式" : `你好，${user?.full_name || '用户'}`}
              </h1>
              <p className="text-white/80 text-sm">
                {isOfflineMode ? "当前为离线模式" : "发现精彩演出，享受音乐时光"}
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {(user?.full_name || 'U').charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {!isOfflineMode && (
            <>
              {/* 搜索栏 */}
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="搜索活动、场馆..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 bg-white/15 backdrop-blur-xl border-white/20 text-white placeholder-white/60 rounded-2xl focus:bg-white/20 transition-all"
                />
              </div>

              {/* 快捷统计 */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/15 backdrop-blur-xl rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">{events.length}</div>
                  <div className="text-white/70 text-xs">热门活动</div>
                </div>
                <div className="bg-white/15 backdrop-blur-xl rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">
                    {events.filter(e => e.available_seats > 0).length}
                  </div>
                  <div className="text-white/70 text-xs">可购买</div>
                </div>
                <div className="bg-white/15 backdrop-blur-xl rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-white mb-1">4.8</div>
                  <div className="text-white/70 text-xs">平均评分</div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="px-6 -mt-4 relative z-10">
        {!isOfflineMode && (
          <>
            {/* 分类导航 */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">浏览分类</h2>
                <Flame className="w-6 h-6 text-orange-500" />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  const isSelected = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`p-4 rounded-2xl transition-all duration-300 ${
                        isSelected
                          ? `bg-gradient-to-br ${category.color} shadow-lg scale-105`
                          : 'bg-white/10 hover:bg-white/15'
                      }`}
                    >
                      <IconComponent className={`w-6 h-6 mx-auto mb-2 ${
                        isSelected ? 'text-white' : 'text-white/70'
                      }`} />
                      <div className={`text-xs font-medium ${
                        isSelected ? 'text-white' : 'text-white/70'
                      }`}>
                        {category.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 推荐活动 */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <TrendingUp className="w-6 h-6 text-pink-500 mr-2" />
                  <h2 className="text-xl font-bold text-white">热门推荐</h2>
                </div>
                <span className="text-sm text-white/60">
                  {filteredEvents.length} 场活动
                </span>
              </div>
              
              {/* 展示现代化App样式卡片 */}
              <div className="mb-4">
                <ModernCard />
              </div>
              
              {filteredEvents.length === 0 ? (
                <div className="text-center py-12">
                  <Music className="w-16 h-16 text-white/30 mx-auto mb-4" />
                  <p className="text-white/60 mb-2">暂无活动</p>
                  <p className="text-white/40 text-sm">
                    {searchQuery || selectedCategory !== "all" 
                      ? "试试其他搜索条件" 
                      : "敬请期待更多精彩活动"}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* 离线模式提示 */}
        {isOfflineMode && (
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Music className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">离线模式</h3>
            <p className="text-white/70 mb-4">
              当前网络不可用，您可以查看已缓存的票券信息
            </p>
            <Link to={createPageUrl("OfflineTickets")}>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl">
                查看离线票券
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
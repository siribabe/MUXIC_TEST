import React, { useState, useEffect } from "react";
import { User } from "@/Entities/all.js";
import { createPageUrl } from "@/utils/index.js";
import { 
  User as UserIcon, Edit3, Settings, Bell, HelpCircle, 
  Shield, LogOut, ChevronRight, Star, Ticket, Calendar,
  Mail, Phone, MapPin, Camera, Crown, Heart
} from "lucide-react";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import { Label } from "@/Components/ui/label.jsx";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        // 检查是否为离线模式
        const offlineMode = sessionStorage.getItem('offline_mode') === 'true';
        setIsOfflineMode(offlineMode);
        
        if (offlineMode) {
          const offlineUser = sessionStorage.getItem('offline_user');
          if (offlineUser) {
            const userData = JSON.parse(offlineUser);
            setUser(userData);
            setEditData(userData);
          }
        } else {
          const userData = await User.me();
          setUser(userData);
          setEditData(userData);
        }
      } catch (error) {
        console.error("加载用户数据失败:", error);
        window.location.href = createPageUrl("Auth");
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleSave = async () => {
    try {
      if (isOfflineMode) {
        // 离线模式下更新 sessionStorage
        sessionStorage.setItem('offline_user', JSON.stringify(editData));
        setUser(editData);
      } else {
        const updatedUser = await User.updateMyUserData(editData);
        setUser(updatedUser);
      }
      setEditing(false);
    } catch (error) {
      console.error("更新用户信息失败:", error);
    }
  };

  const handleLogout = async () => {
    try {
      if (isOfflineMode) {
        sessionStorage.removeItem('offline_user');
        sessionStorage.removeItem('offline_mode');
      } else {
        await User.logout();
      }
      window.location.href = createPageUrl("Auth");
    } catch (error) {
      console.error("登出失败:", error);
    }
  };

  // 用户统计数据（模拟）
  const userStats = {
    totalTickets: 12,
    upcomingEvents: 3,
    favoriteVenues: 8,
    memberSince: "2023年6月"
  };

  // 菜单项配置
  const menuItems = [
    {
      section: "账户设置",
      items: [
        { icon: Bell, label: "通知设置", value: "开启", color: "text-blue-400" },
        { icon: Shield, label: "隐私设置", value: "标准", color: "text-green-400" },
        { icon: Settings, label: "账户安全", value: "", color: "text-orange-400" },
      ]
    },
    {
      section: "帮助支持",
      items: [
        { icon: HelpCircle, label: "帮助中心", value: "", color: "text-purple-400" },
        { icon: Mail, label: "联系客服", value: "", color: "text-pink-400" },
      ]
    }
  ];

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
      {/* 顶部用户信息区域 */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-500"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative p-6 pt-12">
          
          {/* 用户头像和基本信息 */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
                {user?.avatar_url ? (
                  <img 
                    src={user.avatar_url} 
                    alt="头像" 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <span className="text-3xl font-bold text-white">
                    {(user?.full_name || 'U').charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                <Camera className="w-4 h-4 text-white" />
              </button>
              {user?.is_admin && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Crown className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            
            <h1 className="text-2xl font-bold text-white mb-1">
              {user?.full_name || '未设置姓名'}
            </h1>
            <p className="text-white/80 mb-1">{user?.email}</p>
            <div className="flex items-center justify-center">
              <div className={`flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                user?.is_admin 
                  ? 'bg-yellow-500/20 text-yellow-400' 
                  : 'bg-blue-500/20 text-blue-400'
              }`}>
                {user?.is_admin ? (
                  <>
                    <Crown className="w-3 h-3 mr-1" />
                    管理员
                  </>
                ) : (
                  <>
                    <UserIcon className="w-3 h-3 mr-1" />
                    普通用户
                  </>
                )}
              </div>
              {isOfflineMode && (
                <div className="ml-2 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-xs font-medium">
                  离线模式
                </div>
              )}
            </div>
          </div>

          {/* 用户统计 */}
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/15 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Ticket className="w-6 h-6 text-pink-400" />
              </div>
              <div className="text-xl font-bold text-white">{userStats.totalTickets}</div>
              <div className="text-white/60 text-xs">总票券</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/15 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-xl font-bold text-white">{userStats.upcomingEvents}</div>
              <div className="text-white/60 text-xs">即将观看</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/15 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Heart className="w-6 h-6 text-red-400" />
              </div>
              <div className="text-xl font-bold text-white">{userStats.favoriteVenues}</div>
              <div className="text-white/60 text-xs">收藏场馆</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/15 backdrop-blur-xl rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Star className="w-6 h-6 text-yellow-400" />
              </div>
              <div className="text-xl font-bold text-white">4.9</div>
              <div className="text-white/60 text-xs">评分</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-4 relative z-10 space-y-6">
        {/* 个人信息编辑卡片 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center">
              <UserIcon className="w-6 h-6 mr-2 text-pink-400" />
              个人信息
            </h2>
            <Button
              onClick={() => setEditing(!editing)}
              variant="ghost"
              size="sm"
              className="text-pink-400 hover:text-pink-300 hover:bg-pink-500/20"
            >
              <Edit3 className="w-4 h-4 mr-1" />
              {editing ? '取消' : '编辑'}
            </Button>
          </div>

          {editing ? (
            <div className="space-y-4">
              <div>
                <Label className="text-white/80 mb-2 block">姓名</Label>
                <Input
                  value={editData.full_name || ''}
                  onChange={(e) => setEditData({...editData, full_name: e.target.value})}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
              <div>
                <Label className="text-white/80 mb-2 block">邮箱</Label>
                <Input
                  value={editData.email || ''}
                  onChange={(e) => setEditData({...editData, email: e.target.value})}
                  className="bg-white/10 border-white/20 text-white"
                  disabled
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <Button 
                  onClick={handleSave}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                >
                  保存修改
                </Button>
                <Button 
                  onClick={() => setEditing(false)}
                  variant="outline"
                  className="flex-1 border-white/20 text-white/70 hover:bg-white/10"
                >
                  取消
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-white/50 mr-3" />
                  <div>
                    <div className="text-white/60 text-sm">邮箱</div>
                    <div className="text-white font-medium">{user?.email}</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center">
                  <UserIcon className="w-5 h-5 text-white/50 mr-3" />
                  <div>
                    <div className="text-white/60 text-sm">注册时间</div>
                    <div className="text-white font-medium">{userStats.memberSince}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 设置菜单 */}
        {menuItems.map((section) => (
          <div key={section.section} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">{section.section}</h3>
            <div className="space-y-1">
              {section.items.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.label}
                    className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mr-4">
                        <IconComponent className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div className="text-left">
                        <div className="text-white font-medium">{item.label}</div>
                        {item.value && (
                          <div className="text-white/60 text-sm">{item.value}</div>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white/60 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {/* 登出按钮 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
          <Button
            onClick={handleLogout}
            className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 font-semibold py-4 rounded-2xl transition-all"
          >
            <LogOut className="w-5 h-5 mr-2" />
            {isOfflineMode ? '退出离线模式' : '退出登录'}
          </Button>
        </div>
      </div>
    </div>
  );
}
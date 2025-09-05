import React, { useState } from "react";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import { Label } from "@/Components/ui/label.jsx";
import { ArrowLeft, Wifi, WifiOff, Shield, Clock, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils/index.js";
import OfflineDataManager from "@/Components/offline/OfflineDataManager.jsx";
import { useNetwork } from "@/Components/offline/NetworkManager.jsx";

export default function OfflineLogin() {
  const navigate = useNavigate();
  const { isOnline } = useNetwork();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // 检查是否有离线数据
  const cacheStats = OfflineDataManager.getCacheStats();
  const hasOfflineData = OfflineDataManager.hasOfflineData();

  const handleOfflineLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!email || !password) {
        throw new Error("请输入邮箱和密码");
      }

      const user = await OfflineDataManager.offlineLogin({ email, password });
      
      // 保存离线登录状态到sessionStorage
      sessionStorage.setItem('offline_user', JSON.stringify(user));
      
      // 跳转到离线票券页面
      navigate(createPageUrl("OfflineTickets"));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 pb-24 flex items-center justify-center">
      <div className="w-full max-w-sm">
        {/* 返回按钮 */}
        <div className="mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </div>

        {/* 离线登录卡片 */}
        <div className="glass-effect rounded-2xl p-6">
          {/* 头部 */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full secondary-gradient flex items-center justify-center">
              <WifiOff className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">离线模式</h1>
            <p className="text-white/70 text-sm">
              无网络环境下查看您的票券信息
            </p>
          </div>

          {/* 网络状态提�?*/}
          <div className={`mb-6 p-3 rounded-xl flex items-center gap-3 ${
            isOnline 
              ? 'bg-green-500/20 border border-green-500/30' 
              : 'bg-red-500/20 border border-red-500/30'
          }`}>
            {isOnline ? (
              <Wifi className="w-5 h-5 text-green-300" />
            ) : (
              <WifiOff className="w-5 h-5 text-red-300" />
            )}
            <div>
              <div className={`text-sm font-medium ${
                isOnline ? 'text-green-300' : 'text-red-300'
              }`}>
                {isOnline ? '网络已连接' : '网络已断开'}
              </div>
              <div className="text-white/70 text-xs">
                {isOnline 
                  ? '建议在线同步最新数据后再使用离线模式' 
                  : '当前处于离线状态，显示缓存的票券信息'
                }
              </div>
            </div>
          </div>

          {/* 缓存状态 */}
          {cacheStats.hasAuth && (
            <div className="mb-6 p-4 bg-white/10 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-blue-300" />
                <span className="text-white font-medium">离线数据状态</span>
              </div>
              <div className="space-y-2 text-sm text-white/80">
                <div className="flex justify-between">
                  <span>缓存票券</span>
                  <span>{cacheStats.ticketCount} 张</span>
                </div>
                <div className="flex justify-between">
                  <span>缓存活动</span>
                  <span>{cacheStats.eventCount} 个</span>
                </div>
                {cacheStats.lastUpdate && (
                  <div className="flex justify-between items-center">
                    <span>最后更新</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(cacheStats.lastUpdate).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 登录表单 */}
          {hasOfflineData ? (
            <form onSubmit={handleOfflineLogin} className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-white mb-2 block">
                  邮箱地址
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入您的邮箱进行离线验证"
                    className="pl-12 bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-white mb-2 block">
                  密码
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="输入您的密码"
                    className="pl-12 pr-12 bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full primary-gradient text-white font-semibold py-3"
              >
                {loading ? "验证中..." : "进入离线模式"}
              </Button>
            </form>
          ) : (
            <div className="text-center">
              <div className="bg-yellow-500/20 border border-yellow-500/30 rounded-xl p-4 mb-4">
                <p className="text-yellow-300 text-sm">
                  暂无离线数据，请先在线登录并查看票券信息
                </p>
              </div>
              <Button
                onClick={() => navigate(createPageUrl("Profile"))}
                variant="outline"
                className="text-white border-white/30 hover:bg-white/10"
              >
                前往在线登录
              </Button>
            </div>
          )}

          {/* 提示信息 */}
          <div className="mt-6 p-3 bg-blue-500/20 rounded-lg">
            <p className="text-blue-300 text-xs text-center">
              💡 离线模式下只能查看已缓存的票券信息，无法进行购票等需要网络的操作
            </p>
          </div>

          {/* 清除缓存按钮 */}
          <div className="mt-4 text-center">
            <button 
              onClick={() => {
                if (confirm('确定要清除所有离线缓存数据吗？清除后需要重新在线登录才能使用离线功能。')) {
                  OfflineDataManager.clearOfflineData();
                  alert('缓存数据已清除，请返回在线登录');
                  navigate(createPageUrl("Auth"));
                }
              }}
              className="text-red-300 text-xs hover:text-red-200 underline"
            >
              清除离线数据
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
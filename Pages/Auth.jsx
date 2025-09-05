import React, { useState, useEffect } from "react";
import { User, Ticket, Event } from "@/Entities/all.js";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import { Label } from "@/Components/ui/label.jsx";
import { Music, Eye, EyeOff, Mail, Lock, User as UserIcon, LogIn, UserPlus, WifiOff } from "lucide-react";
import { createPageUrl } from "@/utils/index.js";
import OfflineDataManager from "@/Components/offline/OfflineDataManager.jsx";

export default function Auth() {
  const [authMode, setAuthMode] = useState('login'); // 'login', 'register', or 'offline'
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  // 检查是否已登录
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await User.me();
        if (user) {
          // 如果已登录，跳转到首页
          window.location.href = createPageUrl("Home");
        }
      } catch (error) {
        // 未登录，继续显示登录界面
      }
    };
    checkAuth();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError("");
    setSuccess("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // 验证输入
      if (!formData.full_name || !formData.email || !formData.password) {
        throw new Error("请填写所有必填字段");
      }
      if (formData.password !== formData.confirmPassword) {
        throw new Error("两次输入的密码不一致");
      }
      if (formData.password.length < 6) {
        throw new Error("密码至少需要6个字符");
      }

      // 注册用户
      await User.create({
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password
      });
      
      setSuccess("注册成功！请登录");
      setAuthMode('login');
      setFormData({ 
        full_name: "", 
        email: formData.email, 
        password: "", 
        confirmPassword: "" 
      });
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (!formData.email || !formData.password) {
        throw new Error("请输入邮箱和密码");
      }

      // 用户登录
      const user = await User.login(formData.email, formData.password);
      
      setSuccess("登录成功！正在缓存数据...");
      
      // 缓存用户认证信息到离线存储
      try {
        await OfflineDataManager.cacheUserAuth(user, formData.password);
        
        // 获取并缓存用户的票券数据
        const userTickets = await Ticket.filter({ user_id: user.id });
        const events = await Event.list();
        
        // 缓存票券和活动数据
        await OfflineDataManager.cacheUserTickets(userTickets, events);
        
        console.log('数据缓存成功，支持离线登录');
      } catch (cacheError) {
        console.warn('数据缓存失败，但不影响登录:', cacheError);
      }
      
      // 跳转到首页
      setTimeout(() => {
        window.location.href = createPageUrl("Home");
      }, 1000);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOfflineMode = () => {
    // 直接跳转到离线登录页面
    window.location.href = createPageUrl("OfflineLogin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pb-24">
      <div className="w-full max-w-md">
        {/* Logo和品牌 */}
        <div className="text-center mb-10">
          <div className="primary-gradient p-6 rounded-3xl inline-block mb-6 shadow-2xl">
            <Music className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">muxic</h1>
          <p className="text-pink-200 text-lg">你的专属音乐票务平台</p>
        </div>

        {/* 主要登录/注册卡片 */}
        <div className="glass-effect rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
          {/* 模式切换标签 */}
          <div className="space-y-3 mb-8">
            {/* 在线登录/注册选项 */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setAuthMode('login');
                  setError("");
                  setSuccess("");
                }}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                  authMode === 'login'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <LogIn className="w-5 h-5 inline mr-2" />
                登录
              </button>
              <button
                onClick={() => {
                  setAuthMode('register');
                  setError("");
                  setSuccess("");
                }}
                className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                  authMode === 'register'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <UserPlus className="w-5 h-5 inline mr-2" />
                注册
              </button>
            </div>
            
            {/* 离线登录选项 */}
            <button
              onClick={handleOfflineMode}
              className="w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 bg-gray-600/80 hover:bg-gray-600 text-white border border-gray-500/50"
            >
              <WifiOff className="w-5 h-5 inline mr-2" />
              离线登录
              <span className="text-xs ml-2 text-gray-300">（查看已缓存的票券）</span>
            </button>
          </div>

          {/* 错误和成功提示 */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-4 mb-6">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}
          
          {success && (
            <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-4 mb-6">
              <p className="text-green-300 text-sm">{success}</p>
            </div>
          )}

          {/* 登录表单 */}
          {authMode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-white mb-2 block font-medium">
                  邮箱地址
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder-white/50 rounded-xl focus:border-pink-500 focus:ring-pink-500"
                    placeholder="请输入邮箱"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="password" className="text-white mb-2 block font-medium">
                  密码
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-12 pr-12 h-14 bg-white/10 border-white/20 text-white placeholder-white/50 rounded-xl focus:border-pink-500 focus:ring-pink-500"
                    placeholder="请输入密码"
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

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 primary-gradient text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    登录中...
                  </div>
                ) : (
                  "登录"
                )}
              </Button>
            </form>
          )}

          {/* 注册表单 */}
          {authMode === 'register' && (
            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <Label htmlFor="full_name" className="text-white mb-2 block font-medium">
                  姓名
                </Label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="full_name"
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => handleInputChange('full_name', e.target.value)}
                    className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder-white/50 rounded-xl focus:border-pink-500 focus:ring-pink-500"
                    placeholder="请输入您的姓名"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reg_email" className="text-white mb-2 block font-medium">
                  邮箱地址
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="reg_email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder-white/50 rounded-xl focus:border-pink-500 focus:ring-pink-500"
                    placeholder="请输入邮箱"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reg_password" className="text-white mb-2 block font-medium">
                  密码
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="reg_password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-12 pr-12 h-14 bg-white/10 border-white/20 text-white placeholder-white/50 rounded-xl focus:border-pink-500 focus:ring-pink-500"
                    placeholder="请输入密码（至少6位）"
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

              <div>
                <Label htmlFor="confirmPassword" className="text-white mb-2 block font-medium">
                  确认密码
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="pl-12 pr-12 h-14 bg-white/10 border-white/20 text-white placeholder-white/50 rounded-xl focus:border-pink-500 focus:ring-pink-500"
                    placeholder="请再次输入密码"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 primary-gradient text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    注册中...
                  </div>
                ) : (
                  "注册"
                )}
              </Button>
            </form>
          )}

          {/* 提示信息 */}
          <div className="mt-8 text-center">
            <p className="text-white/60 text-sm">
              {authMode === 'login' ? (
                <>
                  还没有账户？
                  <button
                    onClick={() => setAuthMode('register')}
                    className="text-pink-300 hover:text-pink-200 ml-1 underline"
                  >
                    立即注册
                  </button>
                </>
              ) : (
                <>
                  已有账户？
                  <button
                    onClick={() => setAuthMode('login')}
                    className="text-pink-300 hover:text-pink-200 ml-1 underline"
                  >
                    立即登录
                  </button>
                </>
              )}
            </p>
          </div>
        </div>

        {/* 演示账户提示 */}
        <div className="mt-8 text-center">
          <div className="glass-effect rounded-2xl p-4">
            <h3 className="text-white font-medium mb-2">演示账户</h3>
            <div className="text-sm space-y-1">
              <p className="text-white/70">普通用户: demo@muxic.com / 123456</p>
              <p className="text-white/70">管理员: admin@muxic.com / admin123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
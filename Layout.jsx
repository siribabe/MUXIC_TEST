import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils/index.js";
import { Home, Ticket, Settings, User, WifiOff, Search, Plus } from "lucide-react";
import { NetworkProvider, useNetwork } from "./Components/offline/NetworkManager.jsx";

function LayoutContent({ children, currentPageName }) {
  const location = useLocation();
  const { isOnline } = useNetwork();
  
  // 检查是否为离线模式
  const isOfflineMode = sessionStorage.getItem('offline_mode') === 'true';

  // 如果是认证页面，不显示导航栏
  if (currentPageName === 'Auth') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 relative overflow-hidden">
        {/* 装饰性背景元素 */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
        <style>
          {`
            :root {
              --primary-gradient: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
              --secondary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
              --dark-bg: rgba(0, 0, 0, 0.4);
            }
            
            .glass-effect {
              background: rgba(255, 255, 255, 0.1);
              backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.2);
            }
            
            .primary-gradient {
              background: var(--primary-gradient);
            }
            
            .secondary-gradient {
              background: var(--secondary-gradient);
            }
            
            .line-clamp-2 {
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
          `}
        </style>
        {children}
      </div>
    );
  }

  // 导航项配置
  const navItems = [
    {
      name: "首页",
      path: createPageUrl("Home"),
      icon: Home,
      key: "Home",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "我的票券", 
      path: createPageUrl("MyTickets"),
      icon: Ticket,
      key: "MyTickets",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "管理",
      path: createPageUrl("Admin"), 
      icon: Settings,
      key: "Admin",
      hideInOffline: true,
      color: "from-orange-500 to-red-500"
    },
    {
      name: "个人",
      path: createPageUrl("Profile"),
      icon: User,
      key: "Profile",
      color: "from-green-500 to-teal-500"
    }
  ];

  // 过滤离线模式下不可用的导航项
  const visibleNavItems = navItems.filter(item => 
    !isOfflineMode || !item.hideInOffline
  );

  // 获取当前激活的导航项
  const getCurrentActiveItem = () => {
    return visibleNavItems.find(item => item.key === currentPageName) || visibleNavItems[0];
  };

  const activeItem = getCurrentActiveItem();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-800 relative overflow-hidden">
      {/* 装饰性背景元素 */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-60 left-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <style>
        {`
          :root {
            --primary-gradient: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
            --secondary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
            --dark-bg: rgba(0, 0, 0, 0.4);
          }
          
          .glass-effect {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          
          .primary-gradient {
            background: var(--primary-gradient);
          }
          
          .secondary-gradient {
            background: var(--secondary-gradient);
          }
          
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          
          .nav-item-active {
            transform: translateY(-4px);
          }
          
          .nav-indicator {
            position: absolute;
            top: -2px;
            left: 50%;
            transform: translateX(-50%);
            width: 4px;
            height: 4px;
            background: white;
            border-radius: 50%;
            animation: pulse 2s infinite;
          }
          
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          
          .floating-element {
            animation: float 3s ease-in-out infinite;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>

      {/* 状态栏区域（网络状态提示） */}
      {!isOnline && !isOfflineMode && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-orange-500/90 backdrop-blur-xl text-white text-center py-2 text-sm font-medium">
          <WifiOff className="w-4 h-4 inline mr-2" />
          网络连接不稳定
        </div>
      )}

      {isOfflineMode && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-blue-500/90 backdrop-blur-xl text-white text-center py-2 text-sm font-medium">
          <WifiOff className="w-4 h-4 inline mr-2" />
          离线模式
        </div>
      )}

      {/* 主内容区域 */}
      <div className="relative min-h-screen">
        {children}
      </div>

      {/* 现代化底部导航栏 */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        {/* 导航栏背景 */}
        <div className="relative">
          {/* 主导航背景 */}
          <div className="bg-black/40 backdrop-blur-2xl border-t border-white/10">
            <div className="px-4 py-2">
              <div className="flex items-center justify-around relative">
                {visibleNavItems.map((item, index) => {
                  const IconComponent = item.icon;
                  const isActive = item.key === currentPageName;
                  
                  return (
                    <Link
                      key={item.key}
                      to={item.path}
                      className={`relative flex flex-col items-center py-2 px-4 rounded-2xl transition-all duration-300 ${
                        isActive 
                          ? 'nav-item-active' 
                          : 'hover:bg-white/10'
                      }`}
                    >
                      {/* 激活状态的背景 */}
                      {isActive && (
                        <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-2xl opacity-20`}></div>
                      )}
                      
                      {/* 激活指示器 */}
                      {isActive && <div className="nav-indicator"></div>}
                      
                      {/* 图标 */}
                      <div className={`relative z-10 w-6 h-6 mb-1 transition-all duration-300 ${
                        isActive 
                          ? 'text-white scale-110' 
                          : 'text-white/60'
                      }`}>
                        <IconComponent className="w-full h-full" />
                      </div>
                      
                      {/* 标签 */}
                      <span className={`relative z-10 text-xs font-medium transition-all duration-300 ${
                        isActive 
                          ? 'text-white' 
                          : 'text-white/60'
                      }`}>
                        {item.name}
                      </span>
                      
                      {/* 激活状态的光晕效果 */}
                      {isActive && (
                        <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-2xl blur-xl opacity-30 -z-10`}></div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* 底部安全区域（适配iPhone等设备） */}
          <div className="bg-black/40 backdrop-blur-2xl h-safe-area-inset-bottom"></div>
        </div>
      </div>

      {/* 浮动操作按钮（仅在首页显示） */}
      {currentPageName === 'Home' && !isOfflineMode && (
        <div className="fixed bottom-24 right-6 z-30">
          <button className="w-14 h-14 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full shadow-2xl flex items-center justify-center floating-element hover:from-pink-600 hover:to-purple-700 transition-all duration-300">
            <Search className="w-6 h-6 text-white" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <NetworkProvider>
      <LayoutContent currentPageName={currentPageName}>
        {children}
      </LayoutContent>
    </NetworkProvider>
  );
}
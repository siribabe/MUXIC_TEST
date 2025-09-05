import React, { useState, useEffect } from "react";
import { User } from "@/Entities/User.js";
import { Settings, Calendar, Users, Plus } from "lucide-react";
import { Button } from "@/Components/ui/button.jsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs.jsx";
import { createPageUrl } from "@/utils/index.js";
import EventManagement from "@/Components/admin/EventManagement.jsx";
import UserManagement from "@/Components/admin/UserManagement.jsx";

export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const userData = await User.me();
      setUser(userData);
      
      // 检查是否为管理�?
      if (!userData.is_admin) {
        // 非管理员用户，跳转回首页
        window.location.href = createPageUrl("Home");
        return;
      }
    } catch (error) {
      console.error("检查管理员权限失败:", error);
      // 如果用户未登录，跳转到登录选择页面
      window.location.href = createPageUrl("LoginChoice");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="primary-gradient w-8 h-8 rounded-full animate-pulse"></div>
      </div>
    );
  }

  if (!user?.is_admin) {
    return (
      <div className="p-4 text-center text-white">
        <h2 className="text-xl font-bold mb-2">访问被拒绝</h2>
        <p className="text-white/70">您没有管理员权限</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pb-24">
      {/* 页面标题 */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">管理中心</h1>
        <p className="text-white/70">管理活动和用户信息</p>
      </div>

      {/* 管理面板 */}
      <div className="glass-effect rounded-2xl overflow-hidden mb-6">
        <Tabs defaultValue="events" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/10 backdrop-blur-sm m-4 rounded-xl p-1 gap-1">
            <TabsTrigger 
              value="events" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 rounded-lg px-4 py-2 font-medium bg-transparent border-0"
            >
              <Calendar className="w-4 h-4 mr-2" />
              活动管理
            </TabsTrigger>
            <TabsTrigger 
              value="users"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:shadow-lg text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 rounded-lg px-4 py-2 font-medium bg-transparent border-0"
            >
              <Users className="w-4 h-4 mr-2" />
              用户管理
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="events" className="p-4 pt-0">
            <EventManagement />
          </TabsContent>
          
          <TabsContent value="users" className="p-4 pt-0">
            <UserManagement currentUser={user} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
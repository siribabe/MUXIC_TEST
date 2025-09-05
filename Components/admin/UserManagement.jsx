import React, { useState, useEffect } from "react";
import { User } from "@/Entities/User.js";
import { Button } from "@/Components/ui/button.jsx";
import { Input } from "@/Components/ui/input.jsx";
import { Label } from "@/Components/ui/label.jsx";
import { Plus, Shield, User as UserIcon, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/Components/ui/dialog.jsx";

export default function UserManagement({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    full_name: "",
    is_admin: false
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const usersData = await User.list('-created_date');
      setUsers(usersData);
    } catch (error) {
      console.error("加载用户失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAdmin = async () => {
    try {
      // 注意：由于base44的User实体是内置的，我们只能更新现有用户的管理员状态
      // 实际的用户注册需要通过邀请功能完成
      alert("管理员用户需要先注册并登录系统，然后在此处设置为管理员");
      setShowForm(false);
    } catch (error) {
      console.error("创建管理员失败", error);
      alert("创建管理员失败");
    }
  };

  const toggleAdminStatus = async (user) => {
    if (user.id === currentUser.id) {
      alert("不能修改自己的管理员状态");
      return;
    }
    
    try {
      await User.update(user.id, { is_admin: !user.is_admin });
      loadUsers();
    } catch (error) {
      console.error("更新用户状态失败", error);
    }
  };

  const handleDeleteUser = async (user) => {
    if (user.id === currentUser.id) {
      alert("不能删除自己的账户");
      return;
    }
    
    if (!confirm(`确定要删除用户 ${user.full_name || user.email} 吗？`)) return;
    
    try {
      await User.delete(user.id);
      loadUsers();
    } catch (error) {
      console.error("删除用户失败:", error);
    }
  };

  if (loading) {
    return <div className="text-white text-center p-4">加载中..</div>;
  }

  return (
    <div className="space-y-4">
      {/* 用户统计和操作 */}
      <div className="flex justify-between items-center">
        <div className="text-white">
          <h3 className="text-lg font-semibold">用户管理</h3>
          <p className="text-white/70 text-sm">
            总用户数: {users.length} | 管理员: {users.filter(u => u.is_admin).length}
          </p>
        </div>
        <Button 
          onClick={() => setShowForm(true)}
          className="primary-gradient text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          添加管理员
        </Button>
      </div>

      {/* 用户列表 */}
      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.id} className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  {user.is_admin ? (
                    <Shield className="w-5 h-5 text-yellow-300" />
                  ) : (
                    <UserIcon className="w-5 h-5 text-white/70" />
                  )}
                </div>
                <div>
                  <div className="text-white font-medium">
                    {user.full_name || "未设置姓名"}
                    {user.id === currentUser.id && (
                      <span className="text-pink-300 text-sm ml-2">(你)</span>
                    )}
                  </div>
                  <div className="text-white/70 text-sm">{user.email}</div>
                  <div className="text-xs text-white/60">
                    {user.is_admin ? "管理员" : "普通用户"}
                  </div>
                </div>
              </div>

              {user.id !== currentUser.id && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleAdminStatus(user)}
                    className={`text-white border-white/30 hover:bg-white/10 ${
                      user.is_admin ? 'text-yellow-300' : ''
                    }`}
                  >
                    {user.is_admin ? "取消管理员" : "设为管理员"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteUser(user)}
                    className="text-red-300 border-red-300 hover:bg-red-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 添加管理员对话框 */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="bg-purple-900/95 backdrop-blur-xl border-white/20 text-white max-w-sm mx-auto">
          <DialogHeader>
            <DialogTitle className="text-white">添加管理员</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="text-sm text-white/80 bg-blue-500/20 rounded-lg p-3">
              <p>💡 提示：管理员用户需要先完成以下步骤：</p>
              <ol className="list-decimal list-inside mt-2 space-y-1 text-xs">
                <li>用户需要先注册并登录系统</li>
                <li>在用户列表中找到该用户</li>
                <li>点击"设为管理员"按钮</li>
              </ol>
            </div>
            
            <div className="text-center">
              <p className="text-white/70 text-sm">
                无法直接创建新管理员账户
              </p>
              <p className="text-white/60 text-xs mt-2">
                请让新管理员先注册登录系统
              </p>
            </div>

            <Button 
              onClick={() => setShowForm(false)}
              className="w-full bg-white/20 hover:bg-white/30 text-white"
            >
              知道了
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
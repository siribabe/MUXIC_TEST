/**
 * 本地用户数据存储
 * 在开发阶段暂时存储用户信息，避免接入数据库
 */

// 模拟用户数据库 - 存储所有注册用户
let users = [
  {
    id: "user_1",
    full_name: "演示用户",
    email: "demo@muxic.com",
    password: "123456", // 实际应用中应该加密
    is_admin: false,
    created_at: new Date().toISOString(),
    avatar_url: null
  },
  {
    id: "admin_1", 
    full_name: "管理员",
    email: "admin@muxic.com",
    password: "admin123",
    is_admin: true,
    created_at: new Date().toISOString(),
    avatar_url: null
  }
];

// 当前登录用户
let currentUser = null;

// 用户数据操作方法
export const UserData = {
  
  // 获取所有用户
  getAllUsers() {
    return [...users];
  },

  // 根据邮箱查找用户
  findByEmail(email) {
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
  },

  // 根据ID查找用户
  findById(id) {
    return users.find(user => user.id === id);
  },

  // 注册新用户
  register(userData) {
    // 检查邮箱是否已存在
    if (this.findByEmail(userData.email)) {
      throw new Error('邮箱已被注册');
    }

    // 创建新用户
    const newUser = {
      id: `user_${Date.now()}`,
      full_name: userData.full_name,
      email: userData.email.toLowerCase(),
      password: userData.password, // 实际应用中应该加密
      is_admin: false,
      created_at: new Date().toISOString(),
      avatar_url: null
    };

    users.push(newUser);
    return newUser;
  },

  // 用户登录验证
  login(email, password) {
    const user = this.findByEmail(email);
    if (!user) {
      throw new Error('用户不存在');
    }

    if (user.password !== password) {
      throw new Error('密码错误');
    }

    // 设置当前登录用户
    currentUser = user;
    
    // 存储到 localStorage 以保持登录状态
    localStorage.setItem('muxic_current_user', JSON.stringify(user));
    
    return user;
  },

  // 获取当前登录用户
  getCurrentUser() {
    if (currentUser) {
      return currentUser;
    }

    // 从 localStorage 恢复登录状态
    const stored = localStorage.getItem('muxic_current_user');
    if (stored) {
      currentUser = JSON.parse(stored);
      return currentUser;
    }

    return null;
  },

  // 用户登出
  logout() {
    currentUser = null;
    localStorage.removeItem('muxic_current_user');
  },

  // 更新用户信息
  updateUser(userId, updateData) {
    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex === -1) {
      throw new Error('用户不存在');
    }

    users[userIndex] = { ...users[userIndex], ...updateData };
    
    // 如果更新的是当前用户，也更新 currentUser
    if (currentUser && currentUser.id === userId) {
      currentUser = users[userIndex];
      localStorage.setItem('muxic_current_user', JSON.stringify(currentUser));
    }

    return users[userIndex];
  },

  // 删除用户
  deleteUser(userId) {
    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex === -1) {
      throw new Error('用户不存在');
    }

    users.splice(userIndex, 1);
    
    // 如果删除的是当前用户，清除登录状态
    if (currentUser && currentUser.id === userId) {
      this.logout();
    }
  }
};

export default UserData;

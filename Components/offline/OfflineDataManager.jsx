import CacheManager from './CacheManager';

class OfflineDataManager {
  constructor() {
    this.USER_KEY = 'user_data';
    this.TICKETS_KEY = 'user_tickets';
    this.EVENTS_KEY = 'user_events';
    this.AUTH_KEY = 'auth_credentials';
  }

  // 缓存用户认证信息
  async cacheUserAuth(user, password = null) {
    try {
      console.log('缓存用户认证调试信息:');
      console.log('用户邮箱:', user.email);
      console.log('密码长度:', password ? password.length : 0);
      
      const passwordHash = password ? this.simpleHash(password + user.email) : null;
      console.log('生成的密码哈希:', passwordHash);

      const authData = {
        user_id: user.id,
        email: user.email,
        full_name: user.full_name,
        is_admin: user.is_admin,
        login_time: Date.now(),
        offline_token: this.generateOfflineToken(user),
        // 存储密码的简单哈希（仅用于离线验证）
        password_hash: passwordHash
      };
      
      console.log('缓存的认证数据:', authData);
      return CacheManager.setCache(this.AUTH_KEY, authData, 24 * 60); // 24小时过期
    } catch (error) {
      console.error('缓存用户认证失败:', error);
      return false;
    }
  }

  // 简单哈希函数（仅用于演示，实际项目应使用更安全的哈希算法）
  simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // 转换为32位整数
    }
    return hash.toString();
  }

  // 生成离线令牌
  generateOfflineToken(user) {
    const tokenData = {
      user_id: user.id,
      email: user.email,
      timestamp: Date.now()
    };
    return btoa(JSON.stringify(tokenData));
  }

  // 验证离线令牌
  verifyOfflineToken(token) {
    try {
      const tokenData = JSON.parse(atob(token));
      const cachedAuth = this.getCachedAuth();
      
      if (!cachedAuth || !tokenData) return false;
      
      return (
        tokenData.user_id === cachedAuth.user_id &&
        tokenData.email === cachedAuth.email &&
        Date.now() - tokenData.timestamp < 24 * 60 * 60 * 1000 // 24小时内有�?
      );
    } catch (error) {
      return false;
    }
  }

  // 获取缓存的认证信�?
  getCachedAuth() {
    return CacheManager.getCache(this.AUTH_KEY);
  }

  // 缓存用户票券数据
  async cacheUserTickets(tickets, events) {
    try {
      // 缓存票券数据
      CacheManager.setCache(this.TICKETS_KEY, tickets, 12 * 60); // 12小时过期
      
      // 缓存相关活动数据
      const eventsMap = {};
      events.forEach(event => {
        eventsMap[event.id] = event;
      });
      CacheManager.setCache(this.EVENTS_KEY, eventsMap, 12 * 60);
      
      return true;
    } catch (error) {
      console.error('缓存票券数据失败:', error);
      return false;
    }
  }

  // 获取缓存的票券数�?
  getCachedTickets() {
    return CacheManager.getCache(this.TICKETS_KEY) || [];
  }

  // 获取缓存的活动数�?
  getCachedEvents() {
    return CacheManager.getCache(this.EVENTS_KEY) || {};
  }

  // 离线登录验证
  async offlineLogin(credentials) {
    const cachedAuth = this.getCachedAuth();
    if (!cachedAuth) {
      throw new Error('没有找到离线登录数据，请先在线登录一次');
    }

    // 检查缓存数据是否包含密码哈希（向后兼容性检查）
    if (!cachedAuth.password_hash) {
      throw new Error('离线数据版本过旧，请重新在线登录以更新离线数据');
    }

    console.log('离线登录调试信息:');
    console.log('输入邮箱:', credentials.email);
    console.log('缓存邮箱:', cachedAuth.email);
    console.log('输入密码长度:', credentials.password ? credentials.password.length : 0);
    console.log('缓存的密码哈希:', cachedAuth.password_hash);

    // 验证邮箱和密码
    const emailMatch = credentials.email && credentials.email === cachedAuth.email;
    
    let passwordMatch = false;
    if (credentials.password && cachedAuth.password_hash) {
      const inputHash = this.simpleHash(credentials.password + credentials.email);
      console.log('计算的输入哈希:', inputHash);
      passwordMatch = inputHash === cachedAuth.password_hash;
    }

    console.log('邮箱匹配:', emailMatch);
    console.log('密码匹配:', passwordMatch);

    if (emailMatch && passwordMatch) {
      return {
        id: cachedAuth.user_id,
        email: cachedAuth.email,
        full_name: cachedAuth.full_name,
        is_admin: cachedAuth.is_admin,
        offline_mode: true,
        last_sync: new Date(cachedAuth.login_time)
      };
    }

    if (!emailMatch) {
      throw new Error('邮箱地址不正确');
    }
    if (!passwordMatch) {
      throw new Error('密码不正确');
    }

    throw new Error('离线登录验证失败');
  }

  // 检查是否有离线数据
  hasOfflineData() {
    const cachedAuth = this.getCachedAuth();
    const cachedTickets = this.getCachedTickets();
    
    return cachedAuth && cachedTickets.length > 0;
  }

  // 清除所有离线数�?
  clearOfflineData() {
    CacheManager.removeCache(this.AUTH_KEY);
    CacheManager.removeCache(this.TICKETS_KEY);
    CacheManager.removeCache(this.EVENTS_KEY);
  }

  // 获取缓存统计信息
  getCacheStats() {
    return {
      hasAuth: !!this.getCachedAuth(),
      ticketCount: this.getCachedTickets().length,
      eventCount: Object.keys(this.getCachedEvents()).length,
      cacheSize: CacheManager.getCacheSize(),
      lastUpdate: this.getCachedAuth()?.login_time || null
    };
  }
}

export default new OfflineDataManager();
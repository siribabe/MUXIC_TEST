
// 缓存管理�?
class CacheManager {
  constructor() {
    this.CACHE_PREFIX = 'muxic_cache_';
    this.CACHE_VERSION = '1.0.0';
  }

  // 加密存储敏感数据
  encrypt(data) {
    try {
      const jsonString = JSON.stringify(data);
      // 先将中文字符等编码为URI组件，再进行Base64编码
      // encodeURIComponent用于UTF-8字符编码，unescape用于处理encodeURIComponent返回�?xx序列，使其成为btoa可处理的Latin-1字符
      return btoa(unescape(encodeURIComponent(jsonString)));
    } catch (error) {
      console.error('加密失败:', error);
      return null;
    }
  }

  // 解密存储的数�?
  decrypt(encryptedData) {
    try {
      // 先进行Base64解码，再将URI组件解码为原始中文字符串
      // atob用于Base64解码，escape用于将Latin-1字符重新编码�?xx序列，decodeURIComponent用于解码URI组件
      const jsonString = decodeURIComponent(escape(atob(encryptedData)));
      return JSON.parse(jsonString);
    } catch (error) {
      console.error('解密失败:', error);
      return null;
    }
  }

  // 设置缓存
  setCache(key, data, expireMinutes = 60) {
    try {
      const cacheData = {
        data: data,
        timestamp: Date.now(),
        expireTime: Date.now() + (expireMinutes * 60 * 1000),
        version: this.CACHE_VERSION
      };
      
      localStorage.setItem(
        `${this.CACHE_PREFIX}${key}`, 
        this.encrypt(cacheData)
      );
      return true;
    } catch (error) {
      console.error('设置缓存失败:', error);
      return false;
    }
  }

  // 获取缓存
  getCache(key) {
    try {
      const encryptedData = localStorage.getItem(`${this.CACHE_PREFIX}${key}`);
      if (!encryptedData) return null;

      const cacheData = this.decrypt(encryptedData);
      if (!cacheData) return null;

      // 检查版�?
      if (cacheData.version !== this.CACHE_VERSION) {
        this.removeCache(key);
        return null;
      }

      // 检查是否过�?
      if (Date.now() > cacheData.expireTime) {
        this.removeCache(key);
        return null;
      }

      return cacheData.data;
    } catch (error) {
      console.error('获取缓存失败:', error);
      return null;
    }
  }

  // 删除缓存
  removeCache(key) {
    try {
      localStorage.removeItem(`${this.CACHE_PREFIX}${key}`);
      return true;
    } catch (error) {
      console.error('删除缓存失败:', error);
      return false;
    }
  }

  // 清除所有缓�?
  clearAllCache() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.CACHE_PREFIX)) {
          localStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('清除缓存失败:', error);
      return false;
    }
  }

  // 获取缓存大小
  getCacheSize() {
    try {
      let totalSize = 0;
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.CACHE_PREFIX)) {
          totalSize += localStorage.getItem(key).length;
        }
      });
      return totalSize;
    } catch (error) {
      return 0;
    }
  }
}

export default new CacheManager();

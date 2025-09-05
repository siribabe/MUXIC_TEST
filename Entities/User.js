/**
 * 用户实体类
 * 处理所有与用户相关的数据操作
 * 支持本地存储的注册和登录功能
 */

import { UserData } from '@/data/users.js';

class User {
    /**
     * 获取当前用户信息
     * @returns {Promise<Object>} 用户信息对象
     */
    static async me() {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            const currentUser = UserData.getCurrentUser();
            if (currentUser) {
              resolve(currentUser);
            } else {
              reject(new Error('未登录'));
            }
          } catch (error) {
            console.error('获取用户信息失败:', error);
            reject(new Error('unauthorized'));
          }
        }, 100);
      });
    }
    
    /**
     * 用户注册
     * @param {Object} userData - 用户数据 {full_name, email, password}
     * @returns {Promise<Object>} 创建的用户信息
     */
    static async create(userData) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // 验证必填字段
            if (!userData.full_name || !userData.email || !userData.password) {
              reject(new Error('姓名、邮箱和密码不能为空'));
              return;
            }

            // 验证邮箱格式
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(userData.email)) {
              reject(new Error('邮箱格式不正确'));
              return;
            }

            // 验证密码长度
            if (userData.password.length < 6) {
              reject(new Error('密码长度至少6位'));
              return;
            }

            // 调用本地存储进行注册
            const newUser = UserData.register(userData);
            resolve(newUser);
          } catch (error) {
            console.error('用户注册失败:', error);
            reject(error);
          }
        }, 300);
      });
    }

    /**
     * 用户登录
     * @param {string} email - 邮箱
     * @param {string} password - 密码
     * @returns {Promise<Object>} 登录的用户信息
     */
    static async login(email, password) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // 验证输入
            if (!email || !password) {
              reject(new Error('邮箱和密码不能为空'));
              return;
            }

            // 调用本地存储进行登录验证
            const user = UserData.login(email, password);
            resolve(user);
          } catch (error) {
            console.error('用户登录失败:', error);
            reject(error);
          }
        }, 300);
      });
    }
    
    /**
     * 获取用户列表（管理员功能）
     * @returns {Promise<Array>} 用户列表
     */
    static async list() {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            const users = UserData.getAllUsers();
            resolve(users);
          } catch (error) {
            console.error('获取用户列表失败:', error);
            reject(error);
          }
        }, 200);
      });
    }
    
    /**
     * 更新用户信息
     * @param {string} userId - 用户ID
     * @param {Object} updateData - 要更新的数据
     * @returns {Promise<Object>} 更新后的用户信息
     */
    static async update(userId, updateData) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            const updatedUser = UserData.updateUser(userId, updateData);
            resolve(updatedUser);
          } catch (error) {
            console.error('更新用户信息失败:', error);
            reject(error);
          }
        }, 300);
      });
    }

    /**
     * 更新当前用户信息
     * @param {Object} updateData - 要更新的数据
     * @returns {Promise<Object>} 更新后的用户信息
     */
    static async updateMyUserData(updateData) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            const currentUser = UserData.getCurrentUser();
            if (!currentUser) {
              reject(new Error('未登录'));
              return;
            }

            const updatedUser = UserData.updateUser(currentUser.id, updateData);
            resolve(updatedUser);
          } catch (error) {
            console.error('更新用户信息失败:', error);
            reject(error);
          }
        }, 300);
      });
    }

    /**
     * 删除用户（管理员功能）
     * @param {string} userId - 用户ID
     * @returns {Promise<boolean>} 删除结果
     */
    static async delete(userId) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            UserData.deleteUser(userId);
            resolve(true);
          } catch (error) {
            console.error('删除用户失败:', error);
            reject(error);
          }
        }, 300);
      });
    }
    
    /**
     * Google登录重定向（暂时保留原有功能）
     * @param {string} redirectUrl - 登录成功后的重定向URL
     */
    static loginWithRedirect(redirectUrl) {
      console.log('跳转到Google登录:', redirectUrl);
      window.location.href = redirectUrl;
    }
    
    /**
     * 登出
     * @returns {Promise<void>}
     */
    static async logout() {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // 清除登录状态
            UserData.logout();
            resolve();
          } catch (error) {
            console.error('登出失败:', error);
            reject(error);
          }
        }, 100);
      });
    }
  }
  
  // 同时支持命名导出和默认导出
  export { User };
  export default User;
/**
 * 工具函数集合
 * 提供项目中常用的工具方法
 */

/**
 * 创建页面URL
 * @param {string} pageName - 页面名称
 * @param {string} params - URL参数
 * @returns {string} 完整的页面URL
 */
export const createPageUrl = (pageName, params = '') => {
    const baseUrl = '/';
    return `${baseUrl}${pageName}${params ? `?${params}` : ''}`;
  };
  
  /**
   * 格式化日期
   * @param {Date|string} date - 日期对象或字符串
   * @param {string} format - 格式化模板
   * @returns {string} 格式化后的日期字符串
   */
  export const formatDate = (date, format = 'YYYY-MM-DD') => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('zh-CN');
  };
  
  /**
   * 防抖函数
   * @param {Function} func - 要防抖的函数
   * @param {number} wait - 等待时间(ms)
   * @returns {Function} 防抖后的函数
   */
  export const debounce = (func, wait = 300) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };
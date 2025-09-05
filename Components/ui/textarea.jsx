/**
 * Textarea组件 - 基础文本域组�?
 * 提供多行文本输入功能
 */

import React from 'react';

/**
 * Textarea组件
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {string} props.placeholder - 占位符文�?
 * @param {string} props.value - 文本域�?
 * @param {Function} props.onChange - 值变化处理函�?
 * @param {number} props.rows - 行数
 * @param {boolean} props.disabled - 是否禁用
 * @param {boolean} props.required - 是否必填
 * @returns {JSX.Element}
 */
export const Textarea = React.forwardRef(({ 
  className = '', 
  placeholder = '',
  value,
  onChange,
  rows = 4,
  disabled = false,
  required = false,
  ...props 
}, ref) => {
  // 基础样式�?
  const baseClasses = `
    w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
    placeholder:text-gray-400 focus:outline-none focus:ring-2 
    focus:ring-blue-500 focus:border-transparent
    disabled:bg-gray-100 disabled:cursor-not-allowed
    transition-colors duration-200 resize-vertical
  `.trim().replace(/\s+/g, ' ');
  
  // 组合样式�?
  const textareaClasses = `${baseClasses} ${className}`.trim();

  return (
    <textarea
      ref={ref}
      className={textareaClasses}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      disabled={disabled}
      required={required}
      {...props}
    />
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
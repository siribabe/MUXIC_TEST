/**
 * Input组件 - 基础输入框组件
 * 提供统一样式的输入框
 */

import React from 'react';

/**
 * Input组件
 * @param {Object} props - 组件属性
 * @param {string} props.className - 自定义样式类
 * @param {string} props.type - 输入框类型
 * @param {string} props.placeholder - 占位符文本
 * @param {string} props.value - 输入框值
 * @param {Function} props.onChange - 值变化处理函数
 * @param {boolean} props.disabled - 是否禁用
 * @param {boolean} props.required - 是否必填
 * @returns {JSX.Element}
 */
export const Input = React.forwardRef(({ 
  className = '', 
  type = 'text',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  required = false,
  ...props 
}, ref) => {
  // 使用我们定制的app-input基础样式，加上额外的自定义类
  const inputClasses = `app-input ${className}`.trim();

  return (
    <input
      ref={ref}
      type={type}
      className={inputClasses}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required={required}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;
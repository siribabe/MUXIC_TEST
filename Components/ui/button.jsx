/**
 * Button组件 - 基础按钮组件
 * 提供多种样式和尺寸的按钮
 */

import React from 'react';

/**
 * Button组件
 * @param {Object} props - 组件属�?
 * @param {React.ReactNode} props.children - 按钮内容
 * @param {string} props.className - 自定义样式类
 * @param {string} props.variant - 按钮变体 ('default', 'outline', 'ghost')
 * @param {string} props.size - 按钮尺寸 ('default', 'sm', 'lg', 'icon')
 * @param {boolean} props.disabled - 是否禁用
 * @param {Function} props.onClick - 点击事件处理函数
 * @param {string} props.type - 按钮类型 ('button', 'submit', 'reset')
 * @returns {JSX.Element}
 */
export const Button = React.forwardRef(({ 
  className = '', 
  variant = 'default', 
  size = 'default',
  disabled = false,
  type = 'button',
  children,
  onClick,
  ...props 
}, ref) => {
  // 基础样式�?
  const baseClasses = `
    inline-flex items-center justify-center rounded-lg font-medium 
    transition-all duration-200 focus:outline-none focus:ring-2 
    focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed
  `.trim().replace(/\s+/g, ' ');
  
  // 变体样式
  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    outline: 'border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700'
  };
  
  // 尺寸样式
  const sizeClasses = {
    default: 'px-4 py-2 text-sm',
    sm: 'px-3 py-1.5 text-xs',
    lg: 'px-6 py-3 text-base',
    icon: 'p-2'
  };
  
  // 组合所有样式类
  const buttonClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.default}
    ${sizeClasses[size] || sizeClasses.default}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
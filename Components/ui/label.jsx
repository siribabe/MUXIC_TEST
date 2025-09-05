/**
 * Label组件 - 基础标签组件
 * 用于表单字段的标签显�?
 */

import React from 'react';

/**
 * Label组件
 * @param {Object} props - 组件属�?
 * @param {React.ReactNode} props.children - 标签内容
 * @param {string} props.className - 自定义样式类
 * @param {string} props.htmlFor - 关联的表单元素ID
 * @returns {JSX.Element}
 */
export const Label = React.forwardRef(({ 
  className = '', 
  htmlFor,
  children,
  ...props 
}, ref) => {
  // 基础样式�?
  const baseClasses = `
    block text-sm font-medium text-gray-700 mb-1
  `.trim();
  
  // 组合样式�?
  const labelClasses = `${baseClasses} ${className}`.trim();

  return (
    <label
      ref={ref}
      htmlFor={htmlFor}
      className={labelClasses}
      {...props}
    >
      {children}
    </label>
  );
});

Label.displayName = 'Label';

export default Label;
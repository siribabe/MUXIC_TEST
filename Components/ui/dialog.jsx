/**
 * Dialog组件 - 对话框组�?
 * 提供模态对话框功能
 */

import React, { createContext, useContext, useState } from 'react';

// 创建Dialog上下�?
const DialogContext = createContext();

/**
 * Dialog容器组件
 * @param {Object} props - 组件属�?
 * @param {boolean} props.open - 是否打开
 * @param {Function} props.onOpenChange - 打开状态变化回�?
 * @param {React.ReactNode} props.children - 子组�?
 * @returns {JSX.Element}
 */
export const Dialog = ({ 
  open = false, 
  onOpenChange,
  children,
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(open);

  const handleOpenChange = (newOpen) => {
    setIsOpen(newOpen);
    if (onOpenChange) {
      onOpenChange(newOpen);
    }
  };

  return (
    <DialogContext.Provider value={{ isOpen, setIsOpen: handleOpenChange }}>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* 背景遮罩 */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => handleOpenChange(false)}
          />
          {/* 对话框内容区�?*/}
          <div className="relative z-10">
            {children}
          </div>
        </div>
      )}
    </DialogContext.Provider>
  );
};

/**
 * DialogContent - 对话框内容组�?
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 内容
 * @returns {JSX.Element}
 */
export const DialogContent = ({ 
  className = '', 
  children,
  ...props 
}) => {
  const baseClasses = `
    bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-0
    glass-effect border border-white/20
    max-h-[calc(100vh-8rem)] flex flex-col
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={`${baseClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};

/**
 * DialogHeader - 对话框头部组�?
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 内容
 * @returns {JSX.Element}
 */
export const DialogHeader = ({ 
  className = '', 
  children,
  ...props 
}) => {
  const baseClasses = `
    mb-4 pb-4 border-b border-gray-200
  `.trim();

  return (
    <div className={`${baseClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};

/**
 * DialogTitle - 对话框标题组�?
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 标题内容
 * @returns {JSX.Element}
 */
export const DialogTitle = ({ 
  className = '', 
  children,
  ...props 
}) => {
  const baseClasses = `
    text-xl font-semibold text-gray-900
  `.trim();

  return (
    <h2 className={`${baseClasses} ${className}`} {...props}>
      {children}
    </h2>
  );
};

// 默认导出Dialog主组�?
export default Dialog;

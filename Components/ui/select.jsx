/**
 * Select组件 - 下拉选择组件
 * 提供下拉选择功能
 */

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

// 创建Select上下�?
const SelectContext = createContext();

/**
 * Select容器组件
 * @param {Object} props - 组件属�?
 * @param {string} props.value - 当前选中�?
 * @param {Function} props.onValueChange - 值变化回�?
 * @param {React.ReactNode} props.children - 子组�?
 * @returns {JSX.Element}
 */
export const Select = ({ 
  value = '', 
  onValueChange,
  children,
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);

  // 同步外部value变化到内部状态
  useEffect(() => {
    setSelectedValue(value);
  }, [value]);

  const handleValueChange = (newValue) => {
    console.log('✅ Select 状态更新:', newValue);
    setSelectedValue(newValue);
    setIsOpen(false);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  return (
    <SelectContext.Provider value={{ 
      isOpen, 
      setIsOpen, 
      selectedValue, 
      handleValueChange 
    }}>
      <div className="relative" {...props}>
        {children}
      </div>
    </SelectContext.Provider>
  );
};

/**
 * SelectTrigger - 选择器触发器
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 内容
 * @returns {JSX.Element}
 */
export const SelectTrigger = ({ 
  className = '', 
  children,
  ...props 
}) => {
  const { isOpen, setIsOpen } = useContext(SelectContext);

  const baseClasses = `
    w-full px-3 py-2 border rounded-lg text-sm
    cursor-pointer focus:outline-none focus:ring-2 
    focus:border-transparent
    flex items-center justify-between
  `.trim().replace(/\s+/g, ' ');

  // 如果没有自定义className，使用默认的亮色主题样式
  const defaultStyles = className ? '' : 'bg-white border-gray-300 text-gray-900 focus:ring-blue-500';

  return (
    <button
      type="button"
      className={`${baseClasses} ${defaultStyles} ${className}`}
      onClick={() => setIsOpen(!isOpen)}
      {...props}
    >
      {children}
      <svg 
        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
};

/**
 * SelectValue - 显示选中值的组件
 * @param {Object} props - 组件属�?
 * @param {string} props.placeholder - 占位符文�?
 * @param {React.ReactNode} props.children - 自定义显示内容
 * @returns {JSX.Element}
 */
export const SelectValue = ({ 
  placeholder = '请选择...',
  children,
  ...props 
}) => {
  const { selectedValue } = useContext(SelectContext);

  // 状态值到显示文本的映射（用于活动状态）
  const statusTextMap = {
    'upcoming': '即将开始',
    'on_sale': '正在售票', 
    'sold_out': '已售罄',
    'cancelled': '已取消'
  };

  // 确定要显示的文本
  let displayText;
  if (children) {
    displayText = children;
  } else if (selectedValue && statusTextMap[selectedValue]) {
    displayText = statusTextMap[selectedValue];
  } else if (selectedValue) {
    displayText = selectedValue;
  } else {
    displayText = placeholder;
  }

  console.log('📝 SelectValue 显示:', displayText);

  return (
    <span className={selectedValue ? 'text-inherit' : 'opacity-70 text-inherit'} {...props}>
      {displayText}
    </span>
  );
};

/**
 * SelectContent - 选择器内容容�?
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 选项内容
 * @returns {JSX.Element}
 */
export const SelectContent = ({ 
  className = '', 
  children,
  ...props 
}) => {
  const { isOpen, setIsOpen } = useContext(SelectContext);
  const contentRef = useRef(null);

  // 点击外部关闭下拉�?
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (contentRef.current && !contentRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  const baseClasses = `
    absolute top-full left-0 right-0 mt-1 
    rounded-lg shadow-lg backdrop-blur-md
    max-h-60 overflow-auto z-50 border
  `.trim().replace(/\s+/g, ' ');

  // 如果没有自定义className，使用默认的亮色主题样式
  const defaultStyles = className ? '' : 'bg-white border-gray-300 text-gray-900';

  return (
    <div 
      ref={contentRef}
      className={`${baseClasses} ${defaultStyles} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * SelectItem - 选择器选项
 * @param {Object} props - 组件属�?
 * @param {string} props.value - 选项�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 选项显示内容
 * @returns {JSX.Element}
 */
export const SelectItem = ({ 
  value,
  className = '', 
  children,
  ...props 
}) => {
  const { selectedValue, handleValueChange } = useContext(SelectContext);
  const isSelected = selectedValue === value;

  const baseClasses = `
    px-3 py-2 text-sm cursor-pointer transition-colors duration-150
    ${isSelected ? 'font-medium opacity-100' : 'opacity-90'}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div
      className={`${baseClasses} ${className}`}
      onClick={() => handleValueChange(value)}
      data-selected={isSelected}
      {...props}
    >
      {children}
    </div>
  );
};

// 默认导出Select主组�?
export default Select;

/**
 * Tabs组件 - 选项卡组�?
 * 提供选项卡切换功能，用于Admin页面等需要多个面板的场景
 */

import React, { createContext, useContext, useState } from 'react';

// 创建Tabs上下�?
const TabsContext = createContext();

/**
 * Tabs容器组件
 * @param {Object} props - 组件属�?
 * @param {string} props.defaultValue - 默认激活的选项卡�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 子组�?
 * @returns {JSX.Element}
 */
export const Tabs = ({ 
  defaultValue, 
  className = '', 
  children,
  ...props 
}) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={`w-full ${className}`} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
};

/**
 * TabsList - 选项卡列表组�?
 * @param {Object} props - 组件属�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 子组�?TabsTrigger)
 * @returns {JSX.Element}
 */
export const TabsList = ({ 
  className = '', 
  children,
  ...props 
}) => {
  const baseClasses = `
    inline-flex h-10 items-center justify-center rounded-lg 
    bg-gray-100 p-1 text-gray-500
  `.trim().replace(/\s+/g, ' ');

  return (
    <div 
      className={`${baseClasses} ${className}`} 
      role="tablist"
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * TabsTrigger - 选项卡触发器组件
 * @param {Object} props - 组件属�?
 * @param {string} props.value - 选项卡�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 选项卡标题内�?
 * @returns {JSX.Element}
 */
export const TabsTrigger = ({ 
  value, 
  className = '', 
  children,
  ...props 
}) => {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  const isActive = activeTab === value;

  const baseClasses = `
    inline-flex items-center justify-center whitespace-nowrap 
    rounded-md px-3 py-1.5 text-sm font-medium ring-offset-white 
    transition-all focus-visible:outline-none focus-visible:ring-2 
    focus-visible:ring-gray-400 focus-visible:ring-offset-2 
    disabled:pointer-events-none disabled:opacity-50
    cursor-pointer
  `.trim().replace(/\s+/g, ' ');

  const stateClasses = isActive 
    ? 'bg-white text-gray-950 shadow-sm' 
    : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900';

  return (
    <button
      className={`${baseClasses} ${stateClasses} ${className}`}
      onClick={() => setActiveTab(value)}
      role="tab"
      aria-selected={isActive}
      data-state={isActive ? 'active' : 'inactive'}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * TabsContent - 选项卡内容组�?
 * @param {Object} props - 组件属�?
 * @param {string} props.value - 对应的选项卡�?
 * @param {string} props.className - 自定义样式类
 * @param {React.ReactNode} props.children - 内容
 * @returns {JSX.Element}
 */
export const TabsContent = ({ 
  value, 
  className = '', 
  children,
  ...props 
}) => {
  const { activeTab } = useContext(TabsContext);
  const isActive = activeTab === value;

  if (!isActive) return null;

  const baseClasses = `
    mt-2 ring-offset-white focus-visible:outline-none 
    focus-visible:ring-2 focus-visible:ring-gray-400 
    focus-visible:ring-offset-2
  `.trim().replace(/\s+/g, ' ');

  return (
    <div
      className={`${baseClasses} ${className}`}
      role="tabpanel"
      data-state={isActive ? 'active' : 'inactive'}
      {...props}
    >
      {children}
    </div>
  );
};

// 默认导出Tabs主组件，同时支持命名导出
export default Tabs;
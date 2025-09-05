/**
 * 主应用组件
 * 设置路由和全局布局
 */

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// 导入布局组件
import Layout from '@/Layout.jsx'

// 导入页面组件
import Home from '@/Pages/Home.jsx'
import Auth from '@/Pages/Auth.jsx'
import Admin from '@/Pages/Admin.jsx'
import MyTickets from '@/Pages/MyTickets.jsx'
import EventDetail from '@/Pages/EventDetail.jsx'
import Profile from '@/Pages/Profile.jsx'
import OfflineLogin from '@/Pages/OfflineLogin.jsx'
import OfflineTickets from '@/Pages/OfflineTockets.jsx'

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <Routes>
        {/* 认证页面 - 使用独立布局 */}
        <Route 
          path="/Auth" 
          element={
            <Layout currentPageName="Auth">
              <Auth />
            </Layout>
          } 
        />
        
        {/* 离线登录页面 */}
        <Route 
          path="/OfflineLogin" 
          element={
            <Layout currentPageName="OfflineLogin">
              <OfflineLogin />
            </Layout>
          } 
        />
        
        {/* 默认页面指向登录 */}
        <Route 
          path="/" 
          element={
            <Layout currentPageName="Auth">
              <Auth />
            </Layout>
          } 
        />
        
        <Route 
          path="/Home" 
          element={
            <Layout currentPageName="Home">
              <Home />
            </Layout>
          } 
        />
        
        <Route 
          path="/MyTickets" 
          element={
            <Layout currentPageName="MyTickets">
              <MyTickets />
            </Layout>
          } 
        />
        
        <Route 
          path="/Admin" 
          element={
            <Layout currentPageName="Admin">
              <Admin />
            </Layout>
          } 
        />
        
        <Route 
          path="/Profile" 
          element={
            <Layout currentPageName="Profile">
              <Profile />
            </Layout>
          } 
        />
        
        <Route 
          path="/EventDetail" 
          element={
            <Layout currentPageName="EventDetail">
              <EventDetail />
            </Layout>
          } 
        />
        
        <Route 
          path="/OfflineTickets" 
          element={
            <Layout currentPageName="OfflineTickets">
              <OfflineTickets />
            </Layout>
          } 
        />
        
        {/* 404页面 */}
        <Route 
          path="*" 
          element={
            <Layout currentPageName="Home">
              <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-white mb-4">404</h1>
                  <p className="text-white/70 mb-8">页面未找到</p>
                  <a 
                    href="/" 
                    className="primary-gradient text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
                  >
                    返回首页
                  </a>
                </div>
              </div>
            </Layout>
          } 
        />
      </Routes>
    </Router>
  )
}

export default App

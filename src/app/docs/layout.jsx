'use client'

import { Footer, Layout, Navbar } from '@nextra/theme-docs'
import { Banner } from 'nextra/components'
import { useEffect, useState } from 'react'
import '@nextra/theme-docs/style.css'

const banner = <Banner storageKey="docs-banner">Welcome to Documentation</Banner>
const navbar = (
  <Navbar
    logo={<b>卿诗雨Book Docs</b>}
  />
)

export default function DocsLayout({ children }) {
  const [pageMap, setPageMap] = useState(null);
  const [currentYear, setCurrentYear] = useState('');
  
  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
    
    import('nextra/page-map').then(({ getPageMap }) => {
      getPageMap().then(setPageMap);
    });
  }, []);
  
  const footer = <Footer>MIT {currentYear} © 卿诗雨Book.</Footer>
  
  if (!pageMap) {
    return (
      <div className="min-h-screen bg-white">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    // 添加全屏样式，覆盖全局布局
    <div className="fixed inset-0 z-50 bg-white overflow-auto">
      <Layout
        banner={banner}
        navbar={navbar}
        pageMap={pageMap}
        docsRepositoryBase="https://github.com/your-username/qsynextjs/tree/main/docs"
        footer={footer}
      >
        {children}
      </Layout>
    </div>
  )
}
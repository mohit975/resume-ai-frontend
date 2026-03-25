import type { ReactNode } from 'react'
import NavBar from './NavBar'
import { ToastProvider } from './ToastProvider'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#F5F5F5] text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <NavBar />
        <main className="w-full px-4 sm:px-6 lg:px-10 py-8 pb-24">
          {children}
        </main>
      </div>
    </ToastProvider>
  )
}

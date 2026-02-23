'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Package,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react'

interface SidebarProps {
  onCollapse?: (isCollapsed: boolean) => void
}

export function Sidebar({ onCollapse }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const handleCollapse = () => {
    const newState = !isCollapsed
    setIsCollapsed(newState)
    onCollapse?.(newState)
  }

  const handleMobileClose = () => {
    setIsMobileOpen(false)
  }

  const navItems = [
    {
      icon: LayoutDashboard,
      label: 'Dashboard',
      href: '/dashboard',
      active: true,
    },
    { icon: ShoppingCart, label: 'Orders', href: '/orders', active: false },
    {
      icon: FileText,
      label: 'Create Quote',
      href: '/quote/new',
      active: false,
      highlight: true,
    },
    { icon: Package, label: 'Inventory', href: '/inventory', active: false },
    { icon: Users, label: 'Customers', href: '/customers', active: false },
    { icon: Settings, label: 'Settings', href: '/settings', active: false },
  ]

  const SidebarContent = () => (
    <>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between px-4 py-6 border-b border-sidebar-border">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-sm">
                ERP
              </span>
            </div>
            <div className="hidden lg:block">
              <h1 className="font-semibold text-foreground text-sm">
                Manufacturing
              </h1>
              <p className="text-muted-foreground text-xs">System</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCollapse}
          className="hidden lg:flex text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.active
          const isHighlighted = item.highlight

          return (
            <Link key={item.href} href={item.href}>
              <button
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : isHighlighted
                      ? 'text-sidebar-primary hover:bg-sidebar-accent'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent',
                  isCollapsed && 'justify-center'
                )}
              >
                <Icon className={cn('w-5 h-5 flex-shrink-0')} />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="px-3 py-4 border-t border-sidebar-border text-xs text-muted-foreground">
          <p className="text-center">© 2024 Manufacturing ERP</p>
        </div>
      )}
    </>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out',
          isCollapsed ? 'w-20' : 'w-64'
        )}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Header Button */}
      <div className="lg:hidden fixed top-0 left-0 z-40">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="rounded-none border-r border-b border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {isMobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={handleMobileClose}
          />
          <aside className="absolute left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border shadow-lg flex flex-col">
            <div className="flex items-center justify-between px-4 py-6 border-b border-sidebar-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                  <span className="text-sidebar-primary-foreground font-bold text-sm">
                    ERP
                  </span>
                </div>
                <div>
                  <h1 className="font-semibold text-foreground text-sm">
                    Manufacturing
                  </h1>
                  <p className="text-muted-foreground text-xs">System</p>
                </div>
              </div>
            </div>
            <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = item.active
                const isHighlighted = item.highlight

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleMobileClose}
                  >
                    <button
                      className={cn(
                        'w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200',
                        isActive
                          ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                          : isHighlighted
                            ? 'text-sidebar-primary hover:bg-sidebar-accent'
                            : 'text-sidebar-foreground hover:bg-sidebar-accent'
                      )}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </Link>
                )
              })}
            </nav>
          </aside>
        </div>
      )}
    </>
  )
}

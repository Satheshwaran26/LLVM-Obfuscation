import { useState } from 'react'
import { 
  Home, 
  Zap, 
  Shield, 
  BarChart3, 
  Settings, 
  TestTube, 
  BookOpen, 
  User,
  Menu,
  X,
  RefreshCw,
  Search,
  Bell,
  Rocket,
  Grid3X3
} from 'lucide-react'

const Navbar = ({ currentPage, onPageChange, onToggleSidebar, isSidebarOpen }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Main overview and quick stats' },
    { id: 'obfuscate', label: 'Obfuscate', icon: Zap, description: 'Primary obfuscation interface' },
    { id: 'security', label: 'Security Center', icon: Shield, description: 'Threat intelligence and updates' },
    { id: 'reports', label: 'Reports', icon: BarChart3, description: 'Generated reports and analytics' },
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Configuration and preferences' },
    { id: 'testlab', label: 'Test Lab', icon: TestTube, description: 'Reverse engineering testing' },
    { id: 'docs', label: 'Documentation', icon: BookOpen, description: 'User guides and API docs' },
    { id: 'profile', label: 'Profile', icon: User, description: 'User account and licensing' }
  ]

  const handleNavClick = (itemId) => {
    onPageChange(itemId)
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="bg-slate-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
           {/* Logo and Brand */}
           <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3" style={{
                background: 'linear-gradient(45deg, #3B82F6 0%, #EF4444 25%, #F59E0B 50%, #10B981 75%)'
              }}>
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                  <Zap className="w-3 h-3 text-slate-800" />
                </div>
              </div>
              <span className="text-xl font-bold text-white">Obfuscator Pro</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`group flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    currentPage === item.id
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                  title={item.description}
                >
                  <span className="hidden lg:block">{item.label}</span>
                </button>
              )
            })}
            <div className="text-slate-400 text-2xl px-2">...</div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-3">
            {/* Refresh */}
            <button className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors">
              <RefreshCw className="w-5 h-5" />
            </button>
            
            {/* Search */}
            <button className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            
            {/* Notifications */}
            <button className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </button>
     
      
            
            {/* Profile */}
            <button className="p-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
            
            

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800 border-t border-slate-700">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`group flex items-center w-full px-3 py-2 rounded-lg text-base font-medium transition-all duration-200 ${
                    currentPage === item.id
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  <div className="flex flex-col items-start">
                    <span>{item.label}</span>
                    <span className="text-xs text-slate-400">{item.description}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

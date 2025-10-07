import { useState } from 'react'
import { 
  Plus, 
  Search, 
  FolderOpen, 
  FileText, 
  Clock, 
  Trash2,
  ChevronDown,
  ChevronRight,
  User,
  Crown,
  Zap,
  Shield,
  BarChart3,
  TestTube,
  Settings,
  Home,
  BookOpen,
  X,
  Menu
} from 'lucide-react'

const Sidebar = ({ currentPage, onPageChange, onNewChat, isOpen, onToggle }) => {
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(true)
  const [isTemplatesExpanded, setIsTemplatesExpanded] = useState(false)

  // Mock history data
  const historyItems = [
    { id: 1, title: 'Obfuscate C++ Library', timestamp: '2 hours ago', type: 'obfuscate' },
    { id: 2, title: 'Secure Python Module', timestamp: '1 day ago', type: 'obfuscate' },
    { id: 3, title: 'JavaScript Bundle Protection', timestamp: '2 days ago', type: 'obfuscate' },
    { id: 4, title: 'Assembly Code Analysis', timestamp: '3 days ago', type: 'security' },
    { id: 5, title: 'Binary File Obfuscation', timestamp: '1 week ago', type: 'obfuscate' },
    { id: 6, title: 'Security Report Generation', timestamp: '1 week ago', type: 'reports' },
    { id: 7, title: 'Test Lab Analysis', timestamp: '2 weeks ago', type: 'testlab' },
    { id: 8, title: 'Configuration Setup', timestamp: '2 weeks ago', type: 'settings' }
  ]

  const templates = [
    { id: 1, name: 'Basic Obfuscation', description: 'Standard security level' },
    { id: 2, name: 'High Security', description: 'Maximum protection' },
    { id: 3, name: 'Performance Focus', description: 'Balanced approach' },
    { id: 4, name: 'Legacy Support', description: 'Older systems' }
  ]

  const getTypeIcon = (type) => {
    switch (type) {
      case 'obfuscate': return <Zap className="w-4 h-4" />
      case 'security': return <Shield className="w-4 h-4" />
      case 'reports': return <BarChart3 className="w-4 h-4" />
      case 'testlab': return <TestTube className="w-4 h-4" />
      case 'settings': return <Settings className="w-4 h-4" />
      case 'dashboard': return <Home className="w-4 h-4" />
      case 'docs': return <BookOpen className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'obfuscate': return 'text-yellow-400'
      case 'security': return 'text-red-400'
      case 'reports': return 'text-blue-400'
      case 'testlab': return 'text-purple-400'
      case 'settings': return 'text-gray-400'
      default: return 'text-slate-400'
    }
  }

  if (!isOpen) {
    return (
      <div className="w-16 bg-white h-[calc(100vh-64px)] flex flex-col border-r border-gray-200 shadow-lg fixed left-0 top-16 z-40">
        <div className="p-4 border-b border-gray-500 flex items-center justify-center">
          <button
            onClick={onToggle}
            className="p-2 hover:bg-gray-100 border border-gray-500 rounded-lg transition-colors"
            title="Open sidebar"
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
        </div>
        
        {/* Profile Icon at Bottom */}
        <div className="mt-auto p-4 border-t border-gray-500 flex items-center justify-center">
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="User Profile"
          >
            <User className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-64 bg-white h-[calc(100vh-64px)] flex flex-col border-r border-gray-500 shadow-lg fixed left-0 top-16 z-40">
      {/* Header with Toggle Button */}
      <div className="p-4 border-b border-gray-500 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center mr-3" style={{
            background: 'linear-gradient(45deg, #3B82F6 0%, #EF4444 25%, #F59E0B 50%, #10B981 75%)'
          }}>
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
              <Zap className="w-3 h-3 text-slate-800" />
            </div>
          </div>
          <span className="text-slate-800 font-bold text-lg">Obfuscator Pro</span>
        </div>
        <button
          onClick={onToggle}
          className="p-2 hover:bg-gray-100 rounded-lg border border-gray-500 transition-colors"
          title={isOpen ? 'Close sidebar' : 'Open sidebar'}
        >
          {isOpen ? (
            <X className="w-5 h-5 text-gray-600" />
          ) : (
            <Menu className="w-5 h-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center space-x-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors group shadow-md"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          <span className="font-medium">New Obfuscation</span>
        </button>
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search history..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-500 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* History Section */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-4">
          <button
            onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 py-2 w-full text-left"
          >
            {isHistoryExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
            <Clock className="w-4 h-4" />
            <span className="font-medium">Recent Activity</span>
          </button>

          {isHistoryExpanded && (
            <div className="mt-2 space-y-1">
              {historyItems.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.type)}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-left group"
                >
                  <span className={`${getTypeColor(item.type)}`}>
                    {getTypeIcon(item.type)}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 text-sm truncate group-hover:text-gray-900">
                      {item.title}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {item.timestamp}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Templates Section */}
        <div className="px-4 mt-6">
          <button
            onClick={() => setIsTemplatesExpanded(!isTemplatesExpanded)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 py-2 w-full text-left"
          >
            {isTemplatesExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
            <FileText className="w-4 h-4" />
            <span className="font-medium">Templates</span>
          </button>

          {isTemplatesExpanded && (
            <div className="mt-2 space-y-1">
              {templates.map((template) => (
                <button
                  key={template.id}
                  className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-50 text-left group"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-700 text-sm truncate group-hover:text-gray-900">
                      {template.name}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {template.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Library Section */}
        <div className="px-4 mt-6">
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 py-2 w-full text-left">
            <FolderOpen className="w-4 h-4" />
            <span className="font-medium">Library</span>
          </button>
        </div>
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-gray-500">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-gray-900 text-sm font-medium truncate">Sarath</p>

          </div>
    
        </div>
      </div>
    </div>
  )
}

export default Sidebar

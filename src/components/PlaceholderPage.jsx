import { Home, Zap, Shield, BarChart3, Settings, TestTube, BookOpen, User } from 'lucide-react'

const PlaceholderPage = ({ pageId, pageTitle, pageDescription }) => {
  const getPageIcon = (id) => {
    switch (id) {
      case 'dashboard': return Home
      case 'obfuscate': return Zap
      case 'security': return Shield
      case 'reports': return BarChart3
      case 'settings': return Settings
      case 'testlab': return TestTube
      case 'docs': return BookOpen
      case 'profile': return User
      default: return Home
    }
  }

  const Icon = getPageIcon(pageId)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Icon className="w-12 h-12 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{pageTitle}</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">{pageDescription}</p>
          
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Coming Soon</h2>
              <p className="text-gray-600 mb-6">
                This feature is currently under development. Check back later for updates!
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> This is a placeholder page. The actual functionality will be implemented in future updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlaceholderPage

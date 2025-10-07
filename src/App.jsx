import { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import PlaceholderPage from './components/PlaceholderPage'
import StepIndicator from './components/StepIndicator'
import FileUploadSection from './components/FileUploadSection'
import ParametersStep from './components/ParametersStep'
import ProgressSection from './components/ProgressSection'
import ResultSection from './components/ResultSection'

function App() {
  const [currentPage, setCurrentPage] = useState('obfuscate')
  const [currentStep, setCurrentStep] = useState(1)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [obfuscationParams, setObfuscationParams] = useState({
    level: 'Medium',
    seed: 42,
    functionObfuscation: 80,
    stringObfuscation: 100,
    bogusDensity: 0.75,
    cycles: 3,
    stringEncryption: true,
    bogusCode: true,
    controlFlowFlattening: true,
    symbolStrip: true,
    advancedSettings: false
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStage, setCurrentStage] = useState('')
  const [logs, setLogs] = useState([])
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const steps = [
    { title: 'Upload File', description: 'Select your object file' },
    { title: 'Parameters', description: 'Configure settings' },
    { title: 'Processing', description: 'Obfuscate file' },
    { title: 'Results', description: 'Download results' }
  ]

  const handleFileUpload = (file) => {
    setUploadedFile(file)
    setError(null)
  }

  const handleFileRemove = () => {
    setUploadedFile(null)
  }

  const handleParameterChange = (param, value) => {
    setObfuscationParams(prev => ({
      ...prev,
      [param]: value
    }))
  }

  const handleStepNext = (stepData) => {
    if (stepData?.obfuscationParams) {
      setObfuscationParams(stepData.obfuscationParams)
    }
    if (stepData?.startObfuscation) {
      // Start obfuscation process
      handleObfuscate()
      return
    }
    setCurrentStep(prev => prev + 1)
  }

  const handleStepBack = () => {
    setCurrentStep(prev => Math.max(1, prev - 1))
  }

  const handlePageChange = (pageId) => {
    setCurrentPage(pageId)
    // Reset obfuscation flow when switching pages
    if (pageId !== 'obfuscate') {
      setCurrentStep(1)
      setUploadedFile(null)
      setIsProcessing(false)
      setProgress(0)
      setCurrentStage('')
      setLogs([])
      setResult(null)
      setError(null)
    }
  }

  const handleNewChat = () => {
    setCurrentPage('obfuscate')
    setCurrentStep(1)
    setUploadedFile(null)
    setIsProcessing(false)
    setProgress(0)
    setCurrentStage('')
    setLogs([])
    setResult(null)
    setError(null)
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const handleObfuscate = async () => {
    if (!uploadedFile) return
    
    setIsProcessing(true)
    setProgress(0)
    setCurrentStage('Uploading')
    setLogs(['Starting obfuscation process...'])
    setError(null)
    setResult(null)
    setCurrentStep(3) // Move to processing step

    // Simulate the obfuscation process
    const stages = [
      { name: 'Uploading', duration: 1000 },
      { name: 'Extracting bitcode', duration: 2000 },
      { name: 'Running Pass 1/3', duration: 3000 },
      { name: 'Running Pass 2/3', duration: 3000 },
      { name: 'Running Pass 3/3', duration: 3000 },
      { name: 'Linking', duration: 2000 },
      { name: 'Generating Report', duration: 1000 }
    ]

    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i]
      setCurrentStage(stage.name)
      setProgress((i / stages.length) * 100)
      
      // Add log entry
      setLogs(prev => [...prev.slice(-5), `${new Date().toLocaleTimeString()}: ${stage.name}...`])
      
      await new Promise(resolve => setTimeout(resolve, stage.duration))
    }

    // Complete the process
    setProgress(100)
    setCurrentStage('Completed')
    setLogs(prev => [...prev.slice(-5), `${new Date().toLocaleTimeString()}: Obfuscation completed successfully!`])
    
    // Generate mock result
    const fileSizeBefore = uploadedFile.size
    const fileSizeAfter = Math.floor(fileSizeBefore * (1.2 + Math.random() * 0.3))
    const overhead = Math.floor((fileSizeAfter - fileSizeBefore) / fileSizeBefore * 100)
    
    setResult({
      fileSizeBefore,
      fileSizeAfter,
      overhead,
      fakeCodeCount: Math.floor(Math.random() * 1000) + 500,
      encryptionCycles: obfuscationParams.cycles,
      obfuscationScore: Math.floor(Math.random() * 14) + 85
    })
    
    setIsProcessing(false)
    setCurrentStep(4) // Move to results step
  }

  const handleReset = () => {
    setCurrentStep(1)
    setUploadedFile(null)
    setObfuscationParams({
      level: 'Medium',
      seed: 42,
      functionObfuscation: 80,
      stringObfuscation: 100,
      bogusDensity: 0.75,
      cycles: 3,
      stringEncryption: true,
      bogusCode: true,
      controlFlowFlattening: true,
      symbolStrip: true,
      advancedSettings: false
    })
    setIsProcessing(false)
    setProgress(0)
    setCurrentStage('')
    setLogs([])
    setResult(null)
    setError(null)
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <FileUploadSection 
            uploadedFile={uploadedFile}
            onFileUpload={handleFileUpload}
            onFileRemove={handleFileRemove}
            onNext={() => setCurrentStep(2)}
          />
        )
      case 2:
        return (
          <ParametersStep 
            params={obfuscationParams}
            onParameterChange={handleParameterChange}
            onNext={handleStepNext}
            onBack={handleStepBack}
            uploadedFile={uploadedFile}
          />
        )
      case 3:
        return (
          <ProgressSection 
            progress={progress}
            currentStage={currentStage}
            logs={logs}
          />
        )
      case 4:
        return (
          <ResultSection 
            result={result}
            onReObfuscate={handleObfuscate}
            onReset={handleReset}
          />
        )
      default:
        return null
    }
  }

  const renderCurrentPage = () => {
    if (currentPage !== 'obfuscate') {
      const pageConfig = {
        dashboard: { title: 'Dashboard', description: 'Main overview and quick stats' },
        security: { title: 'Security Center', description: 'Threat intelligence and updates' },
        reports: { title: 'Reports', description: 'Generated reports and analytics' },
        settings: { title: 'Settings', description: 'Configuration and preferences' },
        testlab: { title: 'Test Lab', description: 'Reverse engineering testing' },
        docs: { title: 'Documentation', description: 'User guides and API docs' },
        profile: { title: 'Profile', description: 'User account and licensing' }
      }
      
      const config = pageConfig[currentPage] || { title: 'Page', description: 'Page description' }
      return <PlaceholderPage pageId={currentPage} pageTitle={config.title} pageDescription={config.description} />
    }

  return (
      <div className="min-h-screen bg-white font-montserrat">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="text-center mb-8">
           </div>

          <StepIndicator currentStep={currentStep} steps={steps} />
          
          <div className="max-w-4xl mx-auto">
            {renderCurrentStep()}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onPageChange={handlePageChange} onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      <div className="flex">
        {currentPage === 'obfuscate' && <Sidebar currentPage={currentPage} onPageChange={handlePageChange} onNewChat={handleNewChat} isOpen={isSidebarOpen} onToggle={toggleSidebar} />}
        <div className={`flex-1 min-h-screen ${currentPage === 'obfuscate' ? (isSidebarOpen ? 'ml-64' : 'ml-16') : ''}`}>
          {renderCurrentPage()}
        </div>
      </div>
    </div>
  )
}

export default App

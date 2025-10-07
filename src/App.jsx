import { useState } from 'react'
import FileUploadSection from './components/FileUploadSection'
import ObfuscationParameterSection from './components/ObfuscationParameterSection'
import PolicyAndActionSection from './components/PolicyAndActionSection'
import ProgressSection from './components/ProgressSection'
import ResultSection from './components/ResultSection'

function App() {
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
  const [policyAccepted, setPolicyAccepted] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStage, setCurrentStage] = useState('')
  const [logs, setLogs] = useState([])
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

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

  const handleObfuscate = async () => {
    if (!uploadedFile || !policyAccepted) return
    
    setIsProcessing(true)
    setProgress(0)
    setCurrentStage('Uploading')
    setLogs(['Starting obfuscation process...'])
    setError(null)
    setResult(null)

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
    setCurrentStage('Completed ✅')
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
      obfuscationScore: Math.floor(Math.random() * 40) + 60
    })
    
    setIsProcessing(false)
  }

  const handleReset = () => {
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
    setPolicyAccepted(false)
    setIsProcessing(false)
    setProgress(0)
    setCurrentStage('')
    setLogs([])
    setResult(null)
    setError(null)
  }

  const isFormValid = uploadedFile && policyAccepted

  return (
    <div className="min-h-screen bg-white font-montserrat">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-2">Object File Obfuscator Tool</h1>
          <p className="text-gray-600 text-lg">Secure your compiled code with advanced obfuscation techniques</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <FileUploadSection 
              uploadedFile={uploadedFile}
              onFileUpload={handleFileUpload}
              onFileRemove={handleFileRemove}
            />
            
            <ObfuscationParameterSection 
              params={obfuscationParams}
              onParameterChange={handleParameterChange}
            />
            
            <PolicyAndActionSection 
              policyAccepted={policyAccepted}
              onPolicyChange={setPolicyAccepted}
              onObfuscate={handleObfuscate}
              onReset={handleReset}
              isFormValid={isFormValid}
              isProcessing={isProcessing}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {isProcessing && (
              <ProgressSection 
                progress={progress}
                currentStage={currentStage}
                logs={logs}
              />
            )}
            
            {result && (
              <ResultSection 
                result={result}
                onReObfuscate={handleObfuscate}
                onReset={handleReset}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

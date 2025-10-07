import { Activity, CheckCircle, Circle, Clock } from 'lucide-react'
import { useState, useEffect } from 'react'

const ProgressSection = ({ progress, currentStage, logs }) => {
  const [visibleLogs, setVisibleLogs] = useState([])
  const [currentLogIndex, setCurrentLogIndex] = useState(0)
  
  const processingLogs = [
    '[6:42:12 PM] Running AI model tests...',
    '[6:42:13 PM] Validating quantum resistance...',
    '[6:42:14 PM] Checking compliance requirements...',
    '[6:42:15 PM] AI resistance tests passed ✓',
    '[6:42:15 PM] Generating security report...',
    '[6:42:16 PM] Calculating security metrics...',
    '[6:42:17 PM] Generating compliance report...',
    '[6:42:18 PM] Finalizing documentation...',
    '[6:42:19 PM] Security report generated ✓'
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      if (currentLogIndex < processingLogs.length) {
        setVisibleLogs(prev => [...prev, processingLogs[currentLogIndex]])
        setCurrentLogIndex(prev => prev + 1)
      }
    }, 1000) // Show each log entry every 1 second

    return () => clearInterval(timer)
  }, [currentLogIndex, processingLogs.length])

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Processing</h2>
          <p className="text-gray-600">Please wait while we obfuscate your object file</p>
        </div>
      
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm font-medium text-blue-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-blue-500 h-3 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Current Stage */}
        <div className="mb-6">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0">
              {progress === 100 ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              ) : (
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Clock className="w-3 h-3 text-white animate-pulse" />
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{currentStage}</p>
              <p className="text-xs text-gray-500">
                {progress === 100 ? 'Obfuscation completed successfully!' : 'Please wait while we process your file...'}
              </p>
            </div>
          </div>
        </div>

        {/* Processing Stages */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Processing Stages</h3>
          <div className="space-y-2">
            {[
              { name: 'Analysis', completed: progress > 0 },
              { name: 'Obfuscation', completed: progress > 25 },
              { name: 'Testing', completed: progress > 50 },
              { name: 'Report Generation', completed: progress > 75 },
              { name: 'Completed', completed: progress === 100 }
            ].map((stage, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  stage.completed 
                    ? 'bg-green-500' 
                    : progress > (index * 20) 
                      ? 'bg-blue-500' 
                      : 'bg-gray-300'
                }`}>
                  {stage.completed ? (
                    <CheckCircle className="w-2.5 h-2.5 text-white" />
                  ) : progress > (index * 20) ? (
                    <Circle className="w-2.5 h-2.5 text-white" />
                  ) : (
                    <Circle className="w-2.5 h-2.5 text-gray-500" />
                  )}
                </div>
                <span className={`text-sm ${
                  stage.completed 
                    ? 'text-green-600 font-medium' 
                    : progress > (index * 20) 
                      ? 'text-blue-600 font-medium' 
                      : 'text-gray-500'
                }`}>
                  {stage.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Logs */}
        <div>
          <h3 className="text-sm font-medium text-blue-600 mb-3">Processing Log</h3>
          <div className="bg-gray-900 rounded-lg p-4 h-48 overflow-y-auto">
            <div className="space-y-1">
              {visibleLogs.map((log, index) => (
                <div 
                  key={index} 
                  className={`text-sm font-mono animate-fadeIn ${
                    log.includes('✓') ? 'text-green-400' : 'text-white'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressSection
import { Activity, CheckCircle, Circle, Clock } from 'lucide-react'

const ProgressSection = ({ progress, currentStage, logs }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Processing Your File</h2>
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
              { name: 'Uploading', completed: progress > 0 },
              { name: 'Extracting bitcode', completed: progress > 14 },
              { name: 'Running Pass 1/3', completed: progress > 28 },
              { name: 'Running Pass 2/3', completed: progress > 42 },
              { name: 'Running Pass 3/3', completed: progress > 56 },
              { name: 'Linking', completed: progress > 70 },
              { name: 'Generating Report', completed: progress > 85 },
              { name: 'Completed', completed: progress === 100 }
            ].map((stage, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  stage.completed 
                    ? 'bg-green-500' 
                    : progress > (index * 12.5) 
                      ? 'bg-blue-500' 
                      : 'bg-gray-300'
                }`}>
                  {stage.completed ? (
                    <CheckCircle className="w-2.5 h-2.5 text-white" />
                  ) : progress > (index * 12.5) ? (
                    <Circle className="w-2.5 h-2.5 text-white" />
                  ) : (
                    <Circle className="w-2.5 h-2.5 text-gray-500" />
                  )}
                </div>
                <span className={`text-sm ${
                  stage.completed 
                    ? 'text-green-700 font-medium' 
                    : progress > (index * 12.5) 
                      ? 'text-blue-700 font-medium' 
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
          <h3 className="text-sm font-medium text-gray-700 mb-3">Processing Log</h3>
          <div className="bg-gray-900 rounded-lg p-4 h-32 overflow-y-auto">
            <div className="space-y-1">
              {logs.length === 0 ? (
                <p className="text-gray-400 text-sm">Waiting for processing to start...</p>
              ) : (
                logs.map((log, index) => (
                  <div key={index} className="text-green-400 text-sm font-mono">
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressSection
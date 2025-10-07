import { Upload, FileText, Settings, Play, CheckCircle } from 'lucide-react'

const StepIndicator = ({ currentStep, steps }) => {
  const getStepIcon = (stepNumber) => {
    switch (stepNumber) {
      case 1: return Upload
      case 2: return FileText
      case 3: return Settings
      case 4: return Play
      case 5: return CheckCircle
      default: return Upload
    }
  }

  const getStepStatus = (stepNumber) => {
    if (stepNumber < currentStep) return 'completed'
    if (stepNumber === currentStep) return 'current'
    return 'upcoming'
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200 mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const Icon = getStepIcon(stepNumber)
          const status = getStepStatus(stepNumber)
          
          return (
            <div key={stepNumber} className="flex items-center">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${status === 'completed' 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : status === 'current'
                    ? 'bg-blue-500 border-blue-500 text-white'
                    : 'bg-gray-100 border-gray-300 text-gray-400'
                  }
                `}>
                  {status === 'completed' ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </div>
                <span className={`
                  mt-2 text-xs font-medium text-center max-w-20
                  ${status === 'completed' || status === 'current'
                    ? 'text-gray-900'
                    : 'text-gray-400'
                  }
                `}>
                  {step.title}
                </span>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className={`
                  flex-1 h-0.5 mx-4 transition-all duration-300
                  ${stepNumber < currentStep 
                    ? 'bg-green-500' 
                    : 'bg-gray-200'
                  }
                `} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default StepIndicator

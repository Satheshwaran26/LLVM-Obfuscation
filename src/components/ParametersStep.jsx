import { ChevronRight, Settings, Play, CheckCircle } from 'lucide-react'

const ParametersStep = ({ params, onParameterChange, onNext, onBack, uploadedFile }) => {
  const handleSliderChange = (param, value) => {
    onParameterChange(param, parseFloat(value))
  }

  const handleNumberChange = (param, value) => {
    onParameterChange(param, parseInt(value) || 0)
  }

  const handleCheckboxChange = (param, checked) => {
    onParameterChange(param, checked)
  }

  const handleToggleAdvanced = () => {
    onParameterChange('advancedSettings', !params.advancedSettings)
  }

  const handleNext = () => {
    onNext({ obfuscationParams: params, startObfuscation: true })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Settings className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Obfuscation Parameters</h2>
          <p className="text-gray-600">Configure your obfuscation settings</p>
          {uploadedFile && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-700 flex items-center justify-center space-x-2">
                <CheckCircle className="h-4 w-4" />
                <span>File ready: {uploadedFile.name}</span>
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Settings */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Basic Settings</h3>
            
            {/* Obfuscation Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Obfuscation Level
              </label>
              <select
                value={params.level}
                onChange={(e) => onParameterChange('level', e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Low">Low - Basic obfuscation</option>
                <option value="Medium">Medium - Balanced security</option>
                <option value="High">High - Maximum security</option>
              </select>
            </div>

            {/* Advanced Settings Toggle */}
            <div>
              <button
                onClick={handleToggleAdvanced}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
              >
                <ChevronRight 
                  className={`w-4 h-4 transition-transform ${params.advancedSettings ? 'rotate-90' : ''}`} 
                />
                <span>Advanced Settings</span>
              </button>
            </div>
          </div>

          {/* Advanced Settings Panel */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Advanced Configuration</h3>
            
            {params.advancedSettings ? (
              <div className="space-y-6 p-4 bg-gray-50 rounded-lg">
                {/* Seed */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Seed: {params.seed}
                  </label>
                  <input
                    type="number"
                    value={params.seed}
                    onChange={(e) => handleNumberChange('seed', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="1"
                  />
                </div>

                {/* Function Obfuscation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Function Obfuscation: {params.functionObfuscation}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={params.functionObfuscation}
                    onChange={(e) => handleSliderChange('functionObfuscation', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* String Obfuscation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    String Obfuscation: {params.stringObfuscation}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={params.stringObfuscation}
                    onChange={(e) => handleSliderChange('stringObfuscation', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Bogus Density */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bogus Density: {params.bogusDensity}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={params.bogusDensity}
                    onChange={(e) => handleSliderChange('bogusDensity', e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0</span>
                    <span>1</span>
                  </div>
                </div>

                {/* Cycles */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cycles: {params.cycles}
                  </label>
                  <input
                    type="number"
                    value={params.cycles}
                    onChange={(e) => handleNumberChange('cycles', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="1"
                    max="10"
                  />
                </div>

                {/* Checkboxes */}
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-700">Obfuscation Techniques:</h4>
                  
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={params.stringEncryption}
                      onChange={(e) => handleCheckboxChange('stringEncryption', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">String Encryption</span>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={params.bogusCode}
                      onChange={(e) => handleCheckboxChange('bogusCode', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Bogus Code</span>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={params.controlFlowFlattening}
                      onChange={(e) => handleCheckboxChange('controlFlowFlattening', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Control Flow Flattening</span>
                  </label>

                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={params.symbolStrip}
                      onChange={(e) => handleCheckboxChange('symbolStrip', e.target.checked)}
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">Symbol Strip</span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Settings className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Click "Advanced Settings" to configure detailed parameters</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-xl transition-colors flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Policy</span>
          </button>
          
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>Start Obfuscation</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ParametersStep

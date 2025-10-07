import { ChevronRight, Settings } from 'lucide-react'

const ObfuscationParameterSection = ({ params, onParameterChange }) => {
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

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-black mb-4 flex items-center space-x-2">
        <Settings className="h-5 w-5" />
        <span>Obfuscation Parameters</span>
      </h2>
      
      {/* Obfuscation Level */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Obfuscation Level
        </label>
        <select
          value={params.level}
          onChange={(e) => onParameterChange('level', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {/* Advanced Settings Toggle */}
      <div className="mb-6">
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

      {/* Advanced Settings Panel */}
      {params.advancedSettings && (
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
      )}
    </div>
  )
}

export default ObfuscationParameterSection

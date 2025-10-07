import React, { useState } from 'react'
import { CheckCircle, Play, RotateCcw } from 'lucide-react'

const ParametersStep = ({ uploadedFile, onNext, onBack }) => {
  const [parameters, setParameters] = useState({
    // Basic Settings
    targetPlatform: 'x86_64',
    protectionLevel: 'standard',
    performanceTolerance: 25,
    
    // LLVM Obfuscation
    controlFlow: true,
    instructionSubstitution: true,
    stringEncryption: true,
    
    // Quantum-Resistant Settings
    quantumAlgorithm: 'dilithium',
    securityCategory: 'cat-3',
    
    // AI-Adversarial Protection
    targetModels: ['chatgpt-4', 'claude-3', 'github-copilot'],
    resistanceLevel: 'advanced',
    
    // Critical Infrastructure
    complianceFramework: 'ntro',
    classificationLevel: 'secret'
  })

  const handleParameterChange = (key, value) => {
    setParameters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleModelToggle = (model) => {
    setParameters(prev => ({
      ...prev,
      targetModels: prev.targetModels.includes(model)
        ? prev.targetModels.filter(m => m !== model)
        : [...prev.targetModels, model]
    }))
  }

  const handleNext = () => {
    onNext({ startObfuscation: true })
  }

  // Calculate impact metrics
  const getProtectionLevel = () => {
    const levels = { minimal: 15, standard: 45, high: 75, maximum: 95 }
    return levels[parameters.protectionLevel] || 45
  }

  const getPerformanceImpact = () => {
    return parameters.performanceTolerance
  }

  const getCodeSizeIncrease = () => {
    const base = 1.5
    const protectionMultiplier = { minimal: 1.2, standard: 1.5, high: 2.0, maximum: 2.5 }
    return (base * (protectionMultiplier[parameters.protectionLevel] || 1.5)).toFixed(1) + 'x'
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Obfuscation Parameters</h2>
          <p className="text-gray-600">Configure advanced obfuscation settings for your object file</p>
        </div>

        {/* Uploaded File Info */}
        {uploadedFile && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="text-green-800 font-medium">File Ready:</span>
              <span className="text-green-700">{uploadedFile.name}</span>
              <span className="text-green-600 text-sm">({(uploadedFile.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Basic Settings */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">Basic Settings</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Target Platform</label>
              <select
                value={parameters.targetPlatform}
                onChange={(e) => handleParameterChange('targetPlatform', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="x86_64">x86_64</option>
                <option value="arm64">ARM64</option>
                <option value="risc-v">RISC-V</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Protection Level</label>
              <select
                value={parameters.protectionLevel}
                onChange={(e) => handleParameterChange('protectionLevel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="minimal">Minimal (15%)</option>
                <option value="standard">Standard (45%)</option>
                <option value="high">High (75%)</option>
                <option value="maximum">Maximum (95%)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Performance Tolerance: {parameters.performanceTolerance}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={parameters.performanceTolerance}
                onChange={(e) => handleParameterChange('performanceTolerance', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* LLVM Obfuscation */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">LLVM Obfuscation</h3>
            
            <div className="space-y-4">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={parameters.controlFlow}
                  onChange={(e) => handleParameterChange('controlFlow', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Control Flow Obfuscation</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={parameters.instructionSubstitution}
                  onChange={(e) => handleParameterChange('instructionSubstitution', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">Instruction Substitution</span>
              </label>

              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={parameters.stringEncryption}
                  onChange={(e) => handleParameterChange('stringEncryption', e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-gray-700">String Encryption</span>
              </label>
            </div>
          </div>

          {/* Quantum-Resistant Settings */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">Quantum-Resistant Settings</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Algorithm Selection</label>
              <select
                value={parameters.quantumAlgorithm}
                onChange={(e) => handleParameterChange('quantumAlgorithm', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="crystals-kyber">CRYSTALS-Kyber</option>
                <option value="dilithium">Dilithium</option>
                <option value="sphincs">SPHINCS+</option>
                <option value="falcon">FALCON</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Security Category</label>
              <select
                value={parameters.securityCategory}
                onChange={(e) => handleParameterChange('securityCategory', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="cat-1">Category 1 (AES-128)</option>
                <option value="cat-3">Category 3 (AES-192)</option>
                <option value="cat-5">Category 5 (AES-256)</option>
              </select>
            </div>
          </div>

          {/* AI-Adversarial Protection */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">AI-Adversarial Protection</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Target Models</label>
              <div className="space-y-2">
                {[
                  { value: 'chatgpt-4', label: 'ChatGPT-4' },
                  { value: 'claude-3', label: 'Claude-3' },
                  { value: 'github-copilot', label: 'GitHub Copilot' },
                  { value: 'gemini-pro', label: 'Gemini Pro' }
                ].map(model => (
                  <label key={model.value} className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={parameters.targetModels.includes(model.value)}
                      onChange={() => handleModelToggle(model.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">{model.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resistance Level</label>
              <select
                value={parameters.resistanceLevel}
                onChange={(e) => handleParameterChange('resistanceLevel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="basic">Basic</option>
                <option value="advanced">Advanced</option>
                <option value="maximum">Maximum</option>
              </select>
            </div>
          </div>

          {/* Critical Infrastructure */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">Critical Infrastructure</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Compliance Framework</label>
              <select
                value={parameters.complianceFramework}
                onChange={(e) => handleParameterChange('complianceFramework', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="ntro">NTRO</option>
                <option value="nciipc">NCIIPC</option>
                <option value="nist">NIST</option>
                <option value="iso27001">ISO 27001</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Classification Level</label>
              <select
                value={parameters.classificationLevel}
                onChange={(e) => handleParameterChange('classificationLevel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="confidential">Confidential</option>
                <option value="secret">Secret</option>
                <option value="top-secret">Top Secret</option>
              </select>
            </div>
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
            <span>Back to Upload</span>
          </button>
          
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2"
          >
            <Play className="h-4 w-4" />
            <span>Start Obfuscation</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ParametersStep
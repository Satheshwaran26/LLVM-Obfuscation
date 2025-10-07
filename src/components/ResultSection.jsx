import { Target, Download, RotateCcw, Trash2, AlertTriangle, CheckCircle, TrendingUp, Shield, FileText } from 'lucide-react'

const ResultSection = ({ result, onReObfuscate, onReset }) => {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getObfuscationScoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getObfuscationScoreBg = (score) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  const handleDownload = () => {
    // Simulate file download
    const element = document.createElement('a')
    const file = new Blob(['Obfuscated file content'], { type: 'application/octet-stream' })
    element.href = URL.createObjectURL(file)
    element.download = 'obfuscated_file.zip'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Obfuscation Complete!</h2>
          <p className="text-gray-600">Your file has been successfully obfuscated</p>
        </div>
      
      {/* Warning Banner for High Overhead */}
      {result.overhead > 15 && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <span className="text-yellow-800 font-medium">
              Warning: High performance overhead detected ({result.overhead}%)
            </span>
          </div>
          <p className="text-yellow-700 text-sm mt-1">
            The obfuscation process has resulted in a significant increase in file size. 
            Consider adjusting your obfuscation parameters for better performance.
          </p>
        </div>
      )}

      {/* File Size Comparison */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-3">File Size Analysis</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Before</p>
            <p className="text-xl font-semibold text-gray-900">{formatFileSize(result.fileSizeBefore)}</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">After</p>
            <p className="text-xl font-semibold text-blue-900">{formatFileSize(result.fileSizeAfter)}</p>
          </div>
        </div>
        <div className="mt-3 text-center">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            result.overhead > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
          }`}>
            {result.overhead > 0 ? '+' : ''}{result.overhead}% size increase
          </span>
        </div>
      </div>

      {/* Obfuscation Statistics */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-3">Obfuscation Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Performance Overhead</p>
            <p className="text-2xl font-bold text-gray-900">{result.overhead}%</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Fake Code Inserted</p>
            <p className="text-2xl font-bold text-gray-900">{result.fakeCodeCount.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Encryption Cycles</p>
            <p className="text-2xl font-bold text-gray-900">{result.encryptionCycles}</p>
          </div>
          <div className={`p-4 rounded-lg ${getObfuscationScoreBg(result.obfuscationScore)}`}>
            <p className="text-sm text-gray-600 mb-1">Obfuscation Score</p>
            <p className={`text-2xl font-bold ${getObfuscationScoreColor(result.obfuscationScore)}`}>
              {result.obfuscationScore}/100
            </p>
          </div>
        </div>
      </div>

      {/* Obfuscation Score Gauge */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-3">Security Level</h3>
        <div className="relative">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className={`h-4 rounded-full transition-all duration-1000 ${
                result.obfuscationScore >= 80 ? 'bg-green-500' :
                result.obfuscationScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${result.obfuscationScore}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleDownload}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-xl transition-colors shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Download ZIP</span>
        </button>
        
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onReObfuscate}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Re-Obfuscate</span>
          </button>
          
          <button
            onClick={onReset}
            className="bg-red-100 hover:bg-red-200 text-red-700 font-medium py-2 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
          >
            <Trash2 className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Success Message */}
      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center space-x-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-green-800 font-medium">Obfuscation completed successfully!</span>
        </div>
        <p className="text-green-700 text-sm mt-1">
          Your file has been obfuscated and is ready for download. The obfuscation process has been completed with a security score of {result.obfuscationScore}/100.
        </p>
        </div>
      </div>
    </div>
  )
}

export default ResultSection

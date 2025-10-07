import { useRef } from 'react'
import { Upload, FileText, X, RotateCcw } from 'lucide-react'

const FileUploadSection = ({ uploadedFile, onFileUpload, onFileRemove }) => {
  const fileInputRef = useRef(null)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
      onFileUpload(file)
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const getFileType = (filename) => {
    const ext = filename.split('.').pop().toLowerCase()
    if (['c', 'cpp'].includes(ext)) return 'source'
    if (['bc'].includes(ext)) return 'bitcode'
    if (['o', 'obj'].includes(ext)) return 'object'
    return 'unknown'
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileTypeBadgeColor = (type) => {
    switch (type) {
      case 'source': return 'bg-green-100 text-green-800'
      case 'bitcode': return 'bg-blue-100 text-blue-800'
      case 'object': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-black mb-4 flex items-center space-x-2">
        <Upload className="h-5 w-5" />
        <span>File Upload</span>
      </h2>
      
      {!uploadedFile ? (
        <div className="text-center">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-400 transition-colors">
            <div className="text-gray-500 mb-4">
              <Upload className="mx-auto h-12 w-12" />
            </div>
            <p className="text-lg font-medium text-gray-700 mb-2">Upload Object File</p>
            <p className="text-sm text-gray-500 mb-4">Supports .c, .cpp, .bc, .o, .obj files</p>
            <button
              onClick={handleUploadClick}
              className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-xl transition-colors"
            >
              Choose File
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="text-blue-500">
                <FileText className="h-8 w-8" />
              </div>
              <div>
                <p className="font-medium text-black">{uploadedFile.name}</p>
                <p className="text-sm text-gray-500">{formatFileSize(uploadedFile.size)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getFileTypeBadgeColor(getFileType(uploadedFile.name))}`}>
                {getFileType(uploadedFile.name)}
              </span>
              <button
                onClick={onFileRemove}
                className="text-red-500 hover:text-red-700 p-1"
                title="Remove file"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          <button
            onClick={handleUploadClick}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-xl transition-colors flex items-center justify-center space-x-2"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replace File</span>
          </button>
        </div>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".c,.cpp,.bc,.o,.obj"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  )
}

export default FileUploadSection

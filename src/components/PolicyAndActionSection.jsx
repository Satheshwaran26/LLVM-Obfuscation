import { useState } from 'react'
import { FileText, Play, RotateCcw, X } from 'lucide-react'

const PolicyAndActionSection = ({ 
  policyAccepted, 
  onPolicyChange, 
  onObfuscate, 
  onReset, 
  isFormValid, 
  isProcessing 
}) => {
  const [showPolicyModal, setShowPolicyModal] = useState(false)

  const policyText = `
USAGE POLICY

By using this Object File Obfuscator Tool, you agree to the following terms:

1. LEGAL COMPLIANCE
   - You are responsible for ensuring that obfuscation of your code complies with all applicable laws and regulations in your jurisdiction.
   - You must have proper authorization to obfuscate the code you submit.

2. INTELLECTUAL PROPERTY
   - You represent that you own or have the right to obfuscate the submitted code.
   - You will not submit code that infringes on third-party intellectual property rights.

3. SECURITY AND PRIVACY
   - Files uploaded to this service are processed temporarily and are not stored permanently.
   - We implement reasonable security measures, but you acknowledge that no system is completely secure.
   - You are responsible for the security of your obfuscated files after download.

4. LIABILITY
   - This tool is provided "as is" without warranties of any kind.
   - We are not liable for any damages resulting from the use of this tool.
   - You use this tool at your own risk.

5. PROHIBITED USES
   - Do not use this tool for malicious purposes, including but not limited to:
     * Creating malware or malicious software
     * Circumventing security measures
     * Violating terms of service of other software
     * Any illegal activities

6. DATA HANDLING
   - Uploaded files are processed in memory and deleted after processing.
   - No personal data is collected or stored beyond what is necessary for processing.
   - Processing logs may be retained for debugging purposes but do not contain file contents.

7. MODIFICATIONS
   - We reserve the right to modify this policy at any time.
   - Continued use of the service constitutes acceptance of modified terms.

By checking the acceptance box, you confirm that you have read, understood, and agree to be bound by this usage policy.
  `

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-black mb-4 flex items-center space-x-2">
        <FileText className="h-5 w-5" />
        <span>Policy & Actions</span>
      </h2>
      
      {/* Policy Acceptance */}
      <div className="mb-6">
        <label className="flex items-start space-x-3">
          <input
            type="checkbox"
            checked={policyAccepted}
            onChange={(e) => onPolicyChange(e.target.checked)}
            className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
          />
          <div className="text-sm text-gray-700">
            <span>I accept the </span>
            <button
              onClick={() => setShowPolicyModal(true)}
              className="text-blue-600 hover:text-blue-800 underline font-medium"
            >
              usage policy
            </button>
          </div>
        </label>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={onObfuscate}
          disabled={!isFormValid || isProcessing}
          className={`w-full py-3 px-6 rounded-xl font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
            isFormValid && !isProcessing
              ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Play className="h-4 w-4" />
          <span>{isProcessing ? 'Processing...' : 'Obfuscate'}</span>
        </button>
        
        <button
          onClick={onReset}
          disabled={isProcessing}
          className={`w-full py-2 px-6 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2 ${
            isProcessing
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
          }`}
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Policy Modal */}
      {showPolicyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-black">Usage Policy</h3>
              <button
                onClick={() => setShowPolicyModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono leading-relaxed">
                {policyText}
              </pre>
            </div>
            <div className="flex justify-end p-6 border-t border-gray-200">
              <button
                onClick={() => setShowPolicyModal(false)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-xl font-medium transition-colors"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PolicyAndActionSection

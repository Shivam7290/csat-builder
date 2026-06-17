export default function EditorSidebar({ 
  config, 
  updateConfig, 
  activeTab, 
  setActiveTab, 
  updateOptionText, 
  addOption, 
  deleteOption, 
  handleImageUpload 
}) {
  
  // Tab switch logic
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
  }

  return (
    <div className="w-full md:w-[40%] lg:w-[35%] p-8 border-r border-gray-200 bg-white overflow-y-auto shadow-sm z-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">CSAT Builder</h2>
      
      {/* tab buttons */}
      <div className="flex mb-6 border-b border-gray-200">
        <button 
          onClick={() => handleTabChange('content')} 
          className={activeTab === 'content' ? "flex-1 py-3 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "flex-1 py-3 text-sm font-semibold text-gray-500 hover:text-gray-700"}
        >
          Content
        </button>
        <button 
          onClick={() => handleTabChange('styling')} 
          className={activeTab === 'styling' ? "flex-1 py-3 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 bg-blue-50/50" : "flex-1 py-3 text-sm font-semibold text-gray-500 hover:text-gray-700"}
        >
          Styling
        </button>
      </div>

      {/* content section */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          
          {/* page 1 settings */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Feedback Page</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={config.title} 
                  onChange={(e) => updateConfig('title', e.target.value)} 
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input 
                  type="text" 
                  value={config.subtitle} 
                  onChange={(e) => updateConfig('subtitle', e.target.value)} 
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              
              {/* dynamic options list */}
              <div className="pt-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
                {config.options.map((opt, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input 
                      type="text" 
                      value={opt} 
                      onChange={(e) => updateOptionText(i, e.target.value)} 
                      className="flex-1 p-2 border border-gray-300 rounded outline-none" 
                    />
                    <button 
                      onClick={() => deleteOption(i)} 
                      className="px-3 py-2 bg-red-50 text-red-600 rounded border border-red-200"
                    >
                      X
                    </button>
                  </div>
                ))}
                <button 
                  onClick={addOption} 
                  className="w-full py-2 mt-2 bg-gray-100 text-gray-700 font-medium rounded border border-gray-300"
                >
                  Add New Option
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Button Text</label>
                <input 
                  type="text" 
                  value={config.buttonText} 
                  onChange={(e) => updateConfig('buttonText', e.target.value)} 
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
            </div>
          </div>

          {/* page 2 settings */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Thank You Page</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image Upload</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  className="w-full text-sm text-gray-500" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={config.thankYouTitle} 
                  onChange={(e) => updateConfig('thankYouTitle', e.target.value)} 
                  className="w-full p-2 border border-gray-300 rounded outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input 
                  type="text" 
                  value={config.thankYouSubtitle} 
                  onChange={(e) => updateConfig('thankYouSubtitle', e.target.value)} 
                  className="w-full p-2 border border-gray-300 rounded outline-none" 
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* styling section */}
      {activeTab === 'styling' && (
        <div className="space-y-5 bg-gray-50 p-4 rounded-lg border border-gray-100">
          
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Background Color</label>
            <input type="color" value={config.backgroundColor} onChange={(e) => updateConfig('backgroundColor', e.target.value)} className="w-10 h-10 p-1 rounded cursor-pointer border border-gray-300 bg-white" />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Title Color</label>
            <input type="color" value={config.titleColor} onChange={(e) => updateConfig('titleColor', e.target.value)} className="w-10 h-10 p-1 rounded cursor-pointer border border-gray-300 bg-white" />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Button Color</label>
            <input type="color" value={config.buttonColor} onChange={(e) => updateConfig('buttonColor', e.target.value)} className="w-10 h-10 p-1 rounded cursor-pointer border border-gray-300 bg-white" />
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">Button Text Color</label>
            <input type="color" value={config.buttonTextColor} onChange={(e) => updateConfig('buttonTextColor', e.target.value)} className="w-10 h-10 p-1 rounded cursor-pointer border border-gray-300 bg-white" />
          </div>
          
          <div className="pt-2 border-t border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-1">Border Radius</label>
            <input 
              type="number" 
              value={parseInt(config.borderRadius)} 
              onChange={(e) => updateConfig('borderRadius', e.target.value + 'px')} 
              className="w-full p-2 border border-gray-300 rounded outline-none" 
            />
          </div>
        </div>
      )}
    </div>
  );
}
export default function MobilePreview({ config, previewView, setPreviewView }) {
  
  const activeBtnClass = "px-4 py-1.5 rounded-full text-sm font-medium bg-gray-800 text-white shadow";
  const inactiveBtnClass = "px-4 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200";

  return (
    <div className="flex-1 bg-gray-200 flex flex-col justify-center items-center relative py-10">
      
      <div className="mb-6 bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 z-10 border border-gray-200">
        <span className="text-sm font-bold text-gray-500 mr-2 uppercase tracking-wide">Preview:</span>
        <button 
          onClick={() => setPreviewView('feedback')} 
          className={previewView === 'feedback' ? activeBtnClass : inactiveBtnClass}
        >
          Feedback
        </button>
        <button 
          onClick={() => setPreviewView('thankyou')} 
          className={previewView === 'thankyou' ? activeBtnClass : inactiveBtnClass}
        >
          Thank You
        </button>
      </div>

      <div 
        className="w-[350px] h-[700px] shadow-2xl relative overflow-hidden flex flex-col"
        style={{ 
          backgroundColor: config.backgroundColor, 
          borderRadius: config.borderRadius,
          border: '8px solid #ffffff'
        }}
      >
        <div className="p-6 flex flex-col h-full overflow-y-auto">
          
          {previewView === 'feedback' && (
            <div className="flex flex-col h-full">
              <div className="flex-1 flex flex-col">
                <h2 className="text-2xl font-bold mb-2 text-center" style={{ color: config.titleColor }}>
                  {config.title}
                </h2>
                <p className="text-sm mb-8 text-center text-gray-500">
                  {config.subtitle}
                </p>
                
                <div className="text-4xl mb-8 text-center tracking-widest">
                  ⭐⭐⭐⭐⭐
                </div>
                
                <div className="space-y-3 mb-6">
                  {config.options.map((opt, i) => (
                    <label key={i} className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer bg-white">
                      <input type="radio" name="csat-option" className="mr-3 w-4 h-4" />
                      <span className="text-sm font-medium text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <button 
                className="w-full py-3 mt-auto font-bold text-[15px] hover:opacity-90 transition-opacity"
                style={{ 
                  backgroundColor: config.buttonColor, 
                  color: config.buttonTextColor, 
                  borderRadius: config.borderRadius 
                }}
              >
                {config.buttonText}
              </button>
            </div>
          )}

          {previewView === 'thankyou' && (
            <div className="flex flex-col h-full justify-center items-center text-center">
              
              {config.mediaUrl ? (
                <img src={config.mediaUrl} alt="uploaded media" className="w-32 h-32 object-cover rounded-full mb-6 border-4 border-white shadow-md" />
              ) : (
                <div className="w-32 h-32 bg-gray-100 rounded-full mb-6 flex items-center justify-center border-4 border-white">
                  <span className="text-gray-400 text-xs">No Image</span>
                </div>
              )}
              
              <h2 className="text-2xl font-bold mb-3" style={{ color: config.titleColor }}>
                {config.thankYouTitle}
              </h2>
              <p className="text-sm text-gray-500 max-w-[250px]">
                {config.thankYouSubtitle}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
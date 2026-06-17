import { useState } from 'react';
import EditorSidebar from './components/EditorSidebar';
import MobilePreview from './components/MobilePreview';

export default function App() {
  const [activeTab, setActiveTab] = useState('content');
  const [previewView, setPreviewView] = useState('feedback');

  const [config, setConfig] = useState({
    title: "How was your experience?",
    subtitle: "Please let us know so we can improve.",
    buttonText: "Submit Feedback",
    options: ["Product Quality", "Customer Service", "Delivery Speed"],
    thankYouTitle: "Thank You!",
    thankYouSubtitle: "Your feedback is very valuable to us.",
    mediaUrl: "", 
    backgroundColor: "#ffffff",
    titleColor: "#333333",
    buttonColor: "#000000",
    buttonTextColor: "#ffffff",
    borderRadius: "8px"
  });

  const handleConfigChange = (key, value) => {
    setConfig({ ...config, [key]: value });
  };

  const updateOptionText = (index, newText) => {
    let tempOptions = [...config.options];
    tempOptions[index] = newText;
    handleConfigChange('options', tempOptions);
  };

  const addOption = () => {
    let newOptionList = [...config.options, "New Option"];
    handleConfigChange('options', newOptionList);
  };

  const deleteOption = (targetIndex) => {
    let filteredOptions = config.options.filter((item, index) => {
      return index !== targetIndex;
    });
    handleConfigChange('options', filteredOptions);
  };

  const handleImageUpload = (e) => {
    let file = e.target.files[0];
    if (file) {
      let imageUrl = URL.createObjectURL(file);
      handleConfigChange('mediaUrl', imageUrl);
    }
  };

  return (
    <div className="flex h-screen font-sans bg-gray-50 overflow-hidden">
      <EditorSidebar 
        config={config} 
        updateConfig={handleConfigChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        updateOptionText={updateOptionText}
        addOption={addOption}
        deleteOption={deleteOption}
        handleImageUpload={handleImageUpload}
      />
      <MobilePreview 
        config={config}
        previewView={previewView}
        setPreviewView={setPreviewView}
      />
    </div>
  );
}
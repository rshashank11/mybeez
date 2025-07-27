import React, { useState, useRef, useEffect } from 'react';
import { CloudArrowUp, Trash, Star, X } from '@phosphor-icons/react';

const Photos = ({ mediaItems = [], onFileUpload, onFileRemove, onNext, onBack }) => {
  const [previews, setPreviews] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const newPreviews = mediaItems.map(item => {
      // Check if it's a File object (new upload) or URL string (existing image)
      if (item instanceof File) {
        return URL.createObjectURL(item);
      } else if (typeof item === 'string') {
        // It's already a URL string from backend
        return item;
      } else if (item.url) {
        // It's an object with a url property
        return item.url;
      }
      return ''; // fallback
    });
    setPreviews(newPreviews);

    // Only revoke URLs that we created (File objects)
    return () => {
      newPreviews.forEach((url, index) => {
        if (mediaItems[index] instanceof File) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [mediaItems]);

  const handleFileSelect = (files) => {
    if (!files || files.length === 0) return;
    onFileUpload(files);
  };

  const openPreviewModal = (url) => {
    setPreviewImageUrl(url);
    setIsModalOpen(true);
  };

  const closePreviewModal = () => {
    setIsModalOpen(false);
    setPreviewImageUrl('');
  };

  return (
    <div className="animate-fade-in max-w-3xl">
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50" onClick={closePreviewModal}>
          <div className="relative max-w-4xl max-h-full p-4">
            <button onClick={closePreviewModal} className="absolute -top-2 -right-2 bg-white text-black rounded-full p-1"><X size={20} /></button>
            <img src={previewImageUrl} alt="Preview" className="max-w-full max-h-[80vh] object-contain rounded-lg" />
          </div>
        </div>
      )}

      <h2 className="text-3xl font-bold text-gray-900">Photos & Videos</h2>
      <p className="text-md text-gray-600 mt-2">Add photos and videos. The first image will be your cover photo.</p>
      
      <div onClick={() => fileInputRef.current.click()} className="mt-8 cursor-pointer border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors">
        <CloudArrowUp className="mx-auto h-8 w-8 text-blue-600" />
        <p className="mt-2 text-sm text-gray-500">
          <span className="text-blue-600 font-medium">Click to upload files</span> or drag and drop
        </p>
        <input
          type="file"
          accept="image/*,video/*"
          multiple
          ref={fileInputRef}
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />
      </div>

      <div className="flex gap-3 flex-wrap mt-4">
        {previews.map((previewUrl, idx) => (
          <div key={idx} className="relative group">
            <img
              src={previewUrl}
              alt={`Preview ${idx}`}
              className="w-24 h-24 object-cover rounded-md border cursor-pointer"
              onClick={() => openPreviewModal(previewUrl)}
            />
            {idx === 0 && (
              <div className="absolute top-1 left-1 bg-black/50 text-white text-xs px-1.5 py-0.5 rounded-full flex items-center gap-1">
                <Star size={12} weight="fill" />
                Cover
              </div>
            )}
            <button
              onClick={() => onFileRemove(idx)}
              type="button"
              className="absolute -top-2 -right-2 bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-between">
        <button onClick={onBack} className="bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-lg text-sm">Back</button>
        <button onClick={onNext} className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg text-sm">Save and Continue</button>
      </div>
    </div>
  );
};

export default Photos;
import React, { createContext, useContext, useState, useEffect } from 'react';

interface ImageMap {
  [key: string]: string; // id -> dataUri or url
}

interface ImageContextType {
  customImages: ImageMap;
  setImageUrl: (id: string, url: string) => void;
  removeImage: (id: string) => void;
  resetAllImages: () => void;
  getImageUrl: (id: string) => string | null;
  isModalOpen: boolean;
  activeModalTab: string;
  openModal: (defaultTab?: string) => void;
  closeModal: () => void;
  uploadedCount: number;
}

const STORAGE_KEY = 'elbhaar_custom_client_photos';

const ImageContext = createContext<ImageContextType | undefined>(undefined);

export const ImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customImages, setCustomImages] = useState<ImageMap>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState<string>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customImages));
    } catch (e) {
      console.warn("Could not save photos to localStorage", e);
    }
  }, [customImages]);

  const setImageUrl = (id: string, url: string) => {
    setCustomImages((prev) => ({
      ...prev,
      [id]: url
    }));
  };

  const removeImage = (id: string) => {
    setCustomImages((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const resetAllImages = () => {
    setCustomImages({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn(e);
    }
  };

  const getImageUrl = (id: string): string | null => {
    return customImages[id] || null;
  };

  const openModal = (defaultTab: string = 'all') => {
    setActiveModalTab(defaultTab);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const uploadedCount = Object.keys(customImages).length;

  return (
    <ImageContext.Provider
      value={{
        customImages,
        setImageUrl,
        removeImage,
        resetAllImages,
        getImageUrl,
        isModalOpen,
        activeModalTab,
        openModal,
        closeModal,
        uploadedCount
      }}
    >
      {children}
    </ImageContext.Provider>
  );
};

export const useImageContext = () => {
  const context = useContext(ImageContext);
  if (!context) {
    throw new Error('useImageContext must be used within an ImageProvider');
  }
  return context;
};

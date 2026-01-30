import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { Download, Camera } from 'lucide-react';
import { Card } from './ui/card';

const DownloadButton = () => {
  const [isCapturing, setIsCapturing] = useState(false);

  const handleDownload = async () => {
    setIsCapturing(true);
    
    try {
      // Get the main content area
      const element = document.querySelector('.main-content-capture');
      
      if (!element) {
        alert('Tidak bisa mengambil screenshot. Refresh halaman dan coba lagi.');
        setIsCapturing(false);
        return;
      }

      // Create canvas from element
      const canvas = await html2canvas(element, {
        backgroundColor: '#000000',
        scale: 2, // Higher quality
        logging: false,
        useCORS: true,
        allowTaint: true,
      });

      // Convert to blob and download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `DPO-Info-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsCapturing(false);
      });
    } catch (error) {
      console.error('Error capturing screenshot:', error);
      alert('Gagal mengambil screenshot. Coba lagi.');
      setIsCapturing(false);
    }
  };

  return (
    <div className="mb-12">
      <Card className="bg-gradient-to-br from-orange-900 via-orange-800 to-red-900 border-2 border-orange-500 shadow-2xl overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <Camera className="text-orange-400" size={32} />
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Download Informasi
            </h2>
          </div>

          <p className="text-orange-200 mb-6 text-sm md:text-base">
            Simpan screenshot informasi DPO ini ke galeri Anda 📸
          </p>

          <button
            onClick={handleDownload}
            disabled={isCapturing}
            className={`
              w-full flex items-center justify-center gap-3 p-4 rounded-xl
              font-bold text-lg transition-all duration-300 transform
              ${
                isCapturing
                  ? 'bg-gray-700 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 hover:scale-105 active:scale-95 shadow-lg hover:shadow-orange-500/50'
              }
              text-white
            `}
            data-testid="download-screenshot-button"
          >
            {isCapturing ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                <span>Mengambil Screenshot...</span>
              </>
            ) : (
              <>
                <Download size={24} />
                <span>Download Screenshot</span>
              </>
            )}
          </button>

          <p className="text-orange-300 text-xs mt-3 text-center">
            💡 Tip: Screenshot akan tersimpan di folder Download Anda
          </p>
        </div>
      </Card>
    </div>
  );
};

export default DownloadButton;
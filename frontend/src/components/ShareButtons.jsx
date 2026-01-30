import React, { useState } from 'react';
import { Share2, MessageCircle, Twitter, Facebook, Send, Link2, Check } from 'lucide-react';
import { Card } from './ui/card';

const ShareButtons = () => {
  const [copied, setCopied] = useState(false);
  
  const shareUrl = window.location.href;
  const shareText = '🚨 WASPADA! DPO Mobile Legends - Dicari Pakek Otak! Cek info lengkapnya:';
  const shareTitle = 'DPO - Dicari Pakek Otak | Mobile Legends';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
    window.open(url, '_blank');
  };

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const shareToTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Share cancelled or failed:', err);
      }
    }
  };

  return (
    <div className="mb-12">
      <Card className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 border-2 border-purple-500 shadow-2xl overflow-hidden">
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <Share2 className="text-purple-400" size={32} />
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Bagikan Informasi Ini
            </h2>
          </div>

          <p className="text-purple-200 mb-6 text-sm md:text-base">
            Bantu sebarkan informasi ini ke teman-teman Anda! 🚨
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {/* WhatsApp */}
            <button
              onClick={shareToWhatsApp}
              className="flex flex-col items-center gap-2 p-4 bg-green-600 hover:bg-green-500 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-green-500/50"
              data-testid="share-whatsapp-button"
            >
              <MessageCircle size={28} className="text-white" />
              <span className="text-white text-xs font-semibold">WhatsApp</span>
            </button>

            {/* Twitter */}
            <button
              onClick={shareToTwitter}
              className="flex flex-col items-center gap-2 p-4 bg-blue-500 hover:bg-blue-400 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-blue-500/50"
              data-testid="share-twitter-button"
            >
              <Twitter size={28} className="text-white" />
              <span className="text-white text-xs font-semibold">Twitter</span>
            </button>

            {/* Facebook */}
            <button
              onClick={shareToFacebook}
              className="flex flex-col items-center gap-2 p-4 bg-blue-700 hover:bg-blue-600 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-blue-700/50"
              data-testid="share-facebook-button"
            >
              <Facebook size={28} className="text-white" />
              <span className="text-white text-xs font-semibold">Facebook</span>
            </button>

            {/* Telegram */}
            <button
              onClick={shareToTelegram}
              className="flex flex-col items-center gap-2 p-4 bg-sky-500 hover:bg-sky-400 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-sky-500/50"
              data-testid="share-telegram-button"
            >
              <Send size={28} className="text-white" />
              <span className="text-white text-xs font-semibold">Telegram</span>
            </button>

            {/* Copy Link */}
            <button
              onClick={handleCopyLink}
              className="flex flex-col items-center gap-2 p-4 bg-gray-700 hover:bg-gray-600 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-gray-600/50"
              data-testid="copy-link-button"
            >
              {copied ? <Check size={28} className="text-green-400" /> : <Link2 size={28} className="text-white" />}
              <span className="text-white text-xs font-semibold">
                {copied ? 'Tersalin!' : 'Copy Link'}
              </span>
            </button>
          </div>

          {/* Native Share for Mobile */}
          {navigator.share && (
            <button
              onClick={handleNativeShare}
              className="mt-4 w-full flex items-center justify-center gap-2 p-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg text-white font-semibold"
              data-testid="native-share-button"
            >
              <Share2 size={20} />
              Bagikan dengan Aplikasi Lain
            </button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ShareButtons;
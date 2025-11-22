import React, { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Copy, Download, Eye, QrCode, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { toast } from 'sonner';

export const QRCodeGenerator = ({ businessId, business }) => {
  const [published, setPublished] = useState(false);
  const [publicLink, setPublicLink] = useState('');

  useEffect(() => {
    if (business) {
      setPublished(business.published || false);
      const link = `${window.location.origin}/menu/${businessId}`;
      setPublicLink(link);
    }
  }, [business, businessId]);

  const handlePublish = async (newPublishState) => {
    try {
      await updateDoc(doc(db, 'businesses', businessId), {
        published: newPublishState,
        publishedAt: new Date().toISOString()
      });
      setPublished(newPublishState);
      toast.success(newPublishState ? 'Menu berhasil dipublikasi!' : 'Menu berhasil di-unpublish');
    } catch (error) {
      console.error('Error updating publish status:', error);
      toast.error('Gagal mengupdate status publikasi');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicLink);
    toast.success('Link berhasil disalin!');
  };

  const handleDownloadQR = () => {
    const canvas = document.getElementById('qr-code');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `qr-code-${business?.name || 'menu'}.png`;
      link.click();
      toast.success('QR Code berhasil didownload!');
    }
  };

  const handleOpenMenu = () => {
    window.open(publicLink, '_blank');
  };

  if (!business) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">Mohon lengkapi profil bisnis terlebih dahulu</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">QR Code & Link Publik</h2>
        <p className="text-gray-600">Share menu Anda dengan pelanggan</p>
      </div>

      <div className="space-y-6">
        {/* Publish Toggle */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-6 border-2 border-emerald-200">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <Label htmlFor="publish-toggle" className="text-lg font-semibold text-gray-800">
                Status Publikasi
              </Label>
              <p className="text-sm text-gray-600 mt-1">
                {published ? 'Menu Anda sedang aktif dan dapat diakses pelanggan' : 'Menu belum dipublikasikan'}
              </p>
            </div>
            <Switch
              data-testid="publish-toggle"
              id="publish-toggle"
              checked={published}
              onCheckedChange={handlePublish}
              className="data-[state=checked]:bg-emerald-600"
            />
          </div>
        </div>

        {published && (
          <>
            {/* Public Link */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="flex items-center space-x-2 mb-3">
                <ExternalLink className="w-5 h-5 text-emerald-600" />
                <h3 className="font-semibold text-gray-800">Link Publik</h3>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  data-testid="public-link-input"
                  type="text"
                  value={publicLink}
                  readOnly
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 text-sm"
                />
                <Button
                  data-testid="copy-link-btn"
                  onClick={handleCopyLink}
                  variant="outline"
                  className="border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Salin
                </Button>
                <Button
                  data-testid="open-menu-btn"
                  onClick={handleOpenMenu}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Lihat
                </Button>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="flex items-center space-x-2 mb-4">
                <QrCode className="w-5 h-5 text-emerald-600" />
                <h3 className="font-semibold text-gray-800">QR Code</h3>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-white p-6 rounded-2xl shadow-lg border-4 border-emerald-200 mb-4">
                  <QRCodeCanvas
                    id="qr-code"
                    value={publicLink}
                    size={256}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-600 mb-1">Scan QR Code untuk akses menu</p>
                  <p className="text-xs text-gray-500">{business.name}</p>
                </div>
                <Button
                  data-testid="download-qr-btn"
                  onClick={handleDownloadQR}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download QR Code
                </Button>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-3">Cara Menggunakan:</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
                <li>Download QR Code dan cetak untuk ditempel di meja atau etalase</li>
                <li>Share link publik melalui WhatsApp, Instagram, atau media sosial lainnya</li>
                <li>Pelanggan dapat scan QR atau klik link untuk melihat menu</li>
                <li>Pelanggan dapat order langsung via WhatsApp dari menu digital</li>
              </ol>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

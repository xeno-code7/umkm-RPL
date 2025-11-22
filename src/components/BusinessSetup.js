import React, { useState, useEffect } from 'react';
import { Store, MapPin, Clock, Phone, Palette } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

export const BusinessSetup = ({ business, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    hours: '',
    whatsapp: '',
    template: 'minimalist'
  });

  useEffect(() => {
    if (business) {
      setFormData({
        name: business.name || '',
        location: business.location || '',
        hours: business.hours || '',
        whatsapp: business.whatsapp || '',
        template: business.template || 'minimalist'
      });
    }
  }, [business]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Profil Bisnis</h2>
        <p className="text-gray-600">Lengkapi informasi bisnis UMKM Anda</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name" className="flex items-center space-x-2 mb-2">
            <Store className="w-4 h-4 text-emerald-600" />
            <span>Nama UMKM</span>
          </Label>
          <Input
            data-testid="business-name-input"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Contoh: Warung Makan Bu Ani"
            className="border-emerald-200 focus:border-emerald-500"
            required
          />
        </div>

        <div>
          <Label htmlFor="location" className="flex items-center space-x-2 mb-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Lokasi</span>
          </Label>
          <Input
            data-testid="business-location-input"
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="Contoh: Jl. Merdeka No. 123, Jakarta"
            className="border-emerald-200 focus:border-emerald-500"
            required
          />
        </div>

        <div>
          <Label htmlFor="hours" className="flex items-center space-x-2 mb-2">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>Jam Operasional</span>
          </Label>
          <Input
            data-testid="business-hours-input"
            id="hours"
            value={formData.hours}
            onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
            placeholder="Contoh: 08:00 - 22:00"
            className="border-emerald-200 focus:border-emerald-500"
            required
          />
        </div>

        <div>
          <Label htmlFor="whatsapp" className="flex items-center space-x-2 mb-2">
            <Phone className="w-4 h-4 text-emerald-600" />
            <span>Nomor WhatsApp</span>
          </Label>
          <Input
            data-testid="business-whatsapp-input"
            id="whatsapp"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            placeholder="Contoh: 628123456789 (tanpa +)"
            className="border-emerald-200 focus:border-emerald-500"
            required
          />
          <p className="text-xs text-gray-500 mt-1">Format: 628xxx (tanpa tanda +)</p>
        </div>

        <div>
          <Label className="flex items-center space-x-2 mb-3">
            <Palette className="w-4 h-4 text-emerald-600" />
            <span>Template Menu</span>
          </Label>
          <RadioGroup
            value={formData.template}
            onValueChange={(value) => setFormData({ ...formData, template: value })}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                data-testid="template-minimalist"
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  formData.template === 'minimalist'
                    ? 'border-emerald-600 bg-emerald-50 shadow-lg'
                    : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50'
                }`}
                onClick={() => setFormData({ ...formData, template: 'minimalist' })}
              >
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="minimalist" id="minimalist" />
                  <div className="flex-1">
                    <Label htmlFor="minimalist" className="font-semibold cursor-pointer">
                      Minimalist
                    </Label>
                    <p className="text-sm text-gray-600">Desain simpel dan elegan</p>
                  </div>
                </div>
                <div className="mt-3 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-xs text-gray-500">Clean & Simple</div>
                </div>
              </div>

              <div
                data-testid="template-colorful"
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  formData.template === 'colorful'
                    ? 'border-emerald-600 bg-emerald-50 shadow-lg'
                    : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/50'
                }`}
                onClick={() => setFormData({ ...formData, template: 'colorful' })}
              >
                <div className="flex items-center space-x-3">
                  <RadioGroupItem value="colorful" id="colorful" />
                  <div className="flex-1">
                    <Label htmlFor="colorful" className="font-semibold cursor-pointer">
                      Colorful
                    </Label>
                    <p className="text-sm text-gray-600">Warna-warni dan ceria</p>
                  </div>
                </div>
                <div className="mt-3 h-20 bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 rounded-lg flex items-center justify-center">
                  <div className="text-xs text-purple-700 font-semibold">Vibrant & Fun</div>
                </div>
              </div>
            </div>
          </RadioGroup>
        </div>

        <Button
          data-testid="save-business-btn"
          type="submit"
          className="w-full h-12 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Simpan Profil Bisnis
        </Button>
      </form>
    </div>
  );
};

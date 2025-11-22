import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase';
import { Plus, Edit2, Trash2, GripVertical, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { toast } from 'sonner';

export const MenuManager = ({ businessId, business }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState(['Makanan', 'Minuman', 'Snack']);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    photo: null
  });
  const [photoPreview, setPhotoPreview] = useState('');

  useEffect(() => {
    if (businessId) {
      loadMenu();
    }
  }, [businessId]);

  const loadMenu = async () => {
    try {
      const menuDoc = await getDoc(doc(db, 'menus', businessId));
      if (menuDoc.exists()) {
        setMenuItems(menuDoc.data().items || []);
        if (menuDoc.data().categories) {
          setCategories(menuDoc.data().categories);
        }
      }
    } catch (error) {
      console.error('Error loading menu:', error);
      toast.error('Gagal memuat menu');
    }
  };

  const saveMenu = async (items) => {
    try {
      await setDoc(doc(db, 'menus', businessId), {
        businessId,
        items,
        categories,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error saving menu:', error);
      throw error;
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const uploadPhoto = async (file) => {
    const storageRef = ref(storage, `menu-photos/${businessId}/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    return await getDownloadURL(storageRef);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!business) {
      toast.error('Mohon lengkapi profil bisnis terlebih dahulu');
      return;
    }

    setLoading(true);
    try {
      let photoUrl = editingItem?.photoUrl || '';
      if (formData.photo) {
        photoUrl = await uploadPhoto(formData.photo);
      }

      const newItem = {
        id: editingItem?.id || Date.now().toString(),
        name: formData.name,
        price: parseFloat(formData.price),
        category: formData.category,
        description: formData.description,
        photoUrl,
        order: editingItem?.order || menuItems.length
      };

      let updatedItems;
      if (editingItem) {
        updatedItems = menuItems.map(item => 
          item.id === editingItem.id ? newItem : item
        );
      } else {
        updatedItems = [...menuItems, newItem];
      }

      await saveMenu(updatedItems);
      setMenuItems(updatedItems);
      
      setDialogOpen(false);
      resetForm();
      toast.success(editingItem ? 'Item berhasil diupdate!' : 'Item berhasil ditambahkan!');
    } catch (error) {
      console.error('Error saving item:', error);
      toast.error('Gagal menyimpan item');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      price: item.price.toString(),
      category: item.category,
      description: item.description || '',
      photo: null
    });
    setPhotoPreview(item.photoUrl || '');
    setDialogOpen(true);
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('Yakin ingin menghapus item ini?')) return;

    try {
      const updatedItems = menuItems.filter(item => item.id !== itemId);
      await saveMenu(updatedItems);
      setMenuItems(updatedItems);
      toast.success('Item berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting item:', error);
      toast.error('Gagal menghapus item');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category: '',
      description: '',
      photo: null
    });
    setPhotoPreview('');
    setEditingItem(null);
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(menuItems);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index
    }));

    setMenuItems(updatedItems);
    try {
      await saveMenu(updatedItems);
      toast.success('Urutan menu berhasil diupdate!');
    } catch (error) {
      console.error('Error updating order:', error);
      toast.error('Gagal mengupdate urutan');
    }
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Kelola Menu</h2>
          <p className="text-gray-600">Tambah, edit, atau hapus item menu Anda</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button
              data-testid="add-menu-item-btn"
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingItem ? 'Edit Item Menu' : 'Tambah Item Menu'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <Label htmlFor="photo">Foto Menu</Label>
                <div className="mt-2">
                  {photoPreview ? (
                    <div className="relative w-full h-48 rounded-lg overflow-hidden border-2 border-emerald-200">
                      <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setPhotoPreview('');
                          setFormData({ ...formData, photo: null });
                        }}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-emerald-300 rounded-lg cursor-pointer hover:bg-emerald-50 transition-colors">
                      <ImageIcon className="w-12 h-12 text-emerald-400 mb-2" />
                      <span className="text-sm text-gray-600">Klik untuk upload foto</span>
                      <input
                        data-testid="photo-input"
                        id="photo"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="name">Nama Item</Label>
                <Input
                  data-testid="item-name-input"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Nasi Goreng Special"
                  required
                />
              </div>

              <div>
                <Label htmlFor="price">Harga (Rp)</Label>
                <Input
                  data-testid="item-price-input"
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Contoh: 25000"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Kategori</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                  required
                >
                  <SelectTrigger data-testid="category-select">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  data-testid="item-description-input"
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Deskripsi menu..."
                  rows={3}
                />
              </div>

              <Button
                data-testid="submit-item-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
              >
                {loading ? 'Menyimpan...' : (editingItem ? 'Update Item' : 'Tambah Item')}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {menuItems.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-600">Belum ada menu. Tambahkan item pertama Anda!</p>
        </div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="menu-items">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-3"
              >
                {menuItems.map((item, index) => (
                  <Draggable key={item.id} draggableId={item.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`bg-white border-2 rounded-xl p-4 flex items-center space-x-4 transition-all ${
                          snapshot.isDragging ? 'border-emerald-500 shadow-2xl' : 'border-gray-200'
                        }`}
                      >
                        <div {...provided.dragHandleProps} className="cursor-move">
                          <GripVertical className="w-5 h-5 text-gray-400" />
                        </div>
                        
                        {item.photoUrl && (
                          <img
                            src={item.photoUrl}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        )}
                        
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.category}</p>
                          <p className="text-emerald-600 font-semibold mt-1">
                            Rp {item.price.toLocaleString('id-ID')}
                          </p>
                        </div>

                        <div className="flex space-x-2">
                          <Button
                            data-testid={`edit-item-${item.id}`}
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(item)}
                            className="border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            data-testid={`delete-item-${item.id}`}
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(item.id)}
                            className="border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
};

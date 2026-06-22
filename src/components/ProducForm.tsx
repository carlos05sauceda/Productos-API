
import React, { useState, useEffect } from 'react';
import type { Product, ProductFormData } from '../types/Products';

interface ProductFormProps {
  productToEdit: Product | null;
  onSubmit: (data: ProductFormData) => Promise<boolean>;
  onCancel: () => void;
}

const DEFAULT_FORM: ProductFormData = {
  title: '',
  price: 0,
  description: '',
  categoryId: 1, 
  images: ['https://placehold.co/600x400']
};

export const ProductForm: React.FC<ProductFormProps> = ({ productToEdit, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<ProductFormData>(DEFAULT_FORM);

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        title: productToEdit.title,
        price: productToEdit.price,
        description: productToEdit.description,
        categoryId: productToEdit.category.id || 1,
        images: productToEdit.images
      });
    } else {
      setFormData(DEFAULT_FORM);
    }
  }, [productToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'categoryId' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onSubmit(formData);
    if (success) onCancel();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl shadow-md space-y-4 text-slate-200 max-w-lg mx-auto">
      <h2 className="text-xl font-bold text-indigo-400">{productToEdit ? 'Editar Producto' : 'Nuevo Producto'}</h2>
      
      <div>
        <label className="block text-sm font-medium mb-1">Título</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full bg-slate-700 p-2 rounded border border-slate-600 focus:outline-none focus:border-indigo-500"/>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Precio (L. )</label>
          <input type="number" name="price" value={formData.price} onChange={handleChange} min="1" required className="w-full bg-slate-700 p-2 rounded border border-slate-600 focus:outline-none focus:border-indigo-500"/>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Categoría ID</label>
          <input type="number" name="categoryId" value={formData.categoryId} onChange={handleChange} required className="w-full bg-slate-700 p-2 rounded border border-slate-600 focus:outline-none focus:border-indigo-500"/>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Descripción</label>
        <textarea name="description" value={formData.description} onChange={handleChange} rows={3} required className="w-full bg-slate-700 p-2 rounded border border-slate-600 focus:outline-none focus:border-indigo-500"/>
      </div>

      <div className="flex justify-end space-x-2 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-slate-600 hover:bg-slate-500 rounded transition">Cancelar</button>
        <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded font-semibold transition">Guardar</button>
      </div>
    </form>
  );
};
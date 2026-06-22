
import { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import type { Product, ProductFormData } from '../types/Products';

const API_URL = 'https://api.escuelajs.co/api/v1/products';


const swalConfig = {
  background: '#1e293b', 
  color: '#f1f5f9',      
  confirmButtonColor: '#4f46e5', 
  cancelButtonColor: '#475569',  
};

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const cleanImageUrls = (urls: string[]): string[] => {
    return urls.map(url => {
      let clean = url.replace(/[\]"]/g, '');
      if (!clean.startsWith('http')) {
        clean = 'https://placehold.co/600x400?text=No+Image';
      }
      return clean;
    });
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get<Product[]>(API_URL);
      const sanitized = res.data.map(p => ({
        ...p,
        images: cleanImageUrls(p.images)
      }));
      setProducts(sanitized);
    } catch {
      Swal.fire({
        ...swalConfig,
        icon: 'error',
        title: 'Error de Sincronización',
        text: 'No se pudieron cargar los productos de la API.',
      });
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (data: ProductFormData) => {
    try {
      const res = await axios.post<Product>(API_URL, data);
      const newProduct = { ...res.data, images: cleanImageUrls(res.data.images) };
      setProducts(prev => [newProduct, ...prev]);
      
      Swal.fire({
        ...swalConfig,
        icon: 'success',
        title: '¡Creado!',
        text: 'El producto se agregó correctamente.',
        timer: 2000,
        showConfirmButton: false
      });
      return true;
    } catch {
      Swal.fire({
        ...swalConfig,
        icon: 'error',
        title: 'Error',
        text: 'Hubo un problema al crear el producto.',
      });
      return false;
    }
  };

  const updateProduct = async (id: number, data: Partial<ProductFormData>) => {
    try {
      const res = await axios.put<Product>(`${API_URL}/${id}`, data);
      const updated = { ...res.data, images: cleanImageUrls(res.data.images) };
      setProducts(prev => prev.map(p => (p.id === id ? updated : p)));

      Swal.fire({
        ...swalConfig,
        icon: 'success',
        title: '¡Actualizado!',
        text: 'Los cambios fueron guardados.',
        timer: 2000,
        showConfirmButton: false
      });
      return true;
    } catch {
      Swal.fire({
        ...swalConfig,
        icon: 'error',
        title: 'Error',
        text: 'No se pudieron actualizar los datos.',
      });
      return false;
    }
  };

  const deleteProductWithConfirm = (id: number, title: string) => {
    Swal.fire({
      ...swalConfig,
      title: '¿Estás seguro?',
      text: `Se eliminará permanentemente`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ef4444', 
    }).then(async (result) => {
   
      if (result.isConfirmed) {
        try {
          await axios.delete(`${API_URL}/${id}`);
          
          setProducts(prev => prev.filter(p => p.id !== id));
          
          
          Swal.fire({
            ...swalConfig,
            title: '¡Eliminado!',
            text: 'El producto ha sido removido.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          });
        } catch {
          Swal.fire({
            ...swalConfig,
            confirmButtonColor: '#4f46e5',
            icon: 'error',
            title: 'Error',
            text: 'No se pudo eliminar el producto de la API.',
          });
        }
      }
    });
  };



  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading, createProduct, updateProduct, deleteProduct: deleteProductWithConfirm };
};
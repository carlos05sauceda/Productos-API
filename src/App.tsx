
import React, { useState } from 'react';
import { useProducts } from './hooks/useProducts';
import { ProductForm } from './components/ProducForm';
import type { Product, ProductFormData } from './types/Products';

export const App: React.FC = () => {
  const { products, loading, error, createProduct, updateProduct, deleteProduct } = useProducts();
  const [activeSection, setActiveSection] = useState<'list' | 'form'>('list');
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  

  const handleOpenCreate = () => {
    setProductToEdit(null);
    setActiveSection('form');
  };

  const handleOpenEdit = (product: Product) => {
    setProductToEdit(product);
    setActiveSection('form');
  };

  const handleFormSubmit = async (data: ProductFormData): Promise<boolean> => {
    if (productToEdit) {
      return await updateProduct(productToEdit.id, data);
    } else {
      return await createProduct(data);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-slate-100 font-sans">
      {/* Navbar */}
      <header className="bg-gray-300 border-b border-slate-700 p-4 sticky top-0 z-10 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-wider text-indigo-400">Platzi Store <span className="text-xs font-normal text-slate-400">CRUD</span></h1>
          {activeSection === 'list' && (
            <button onClick={handleOpenCreate} className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-bold transition flex items-center gap-1 shadow-lg shadow-indigo-600/20">
              + Agregar Producto
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto p-6">
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-400 animate-pulse">Sincronizando productos...</p>
          </div>
        ) : activeSection === 'form' ? (
          <ProductForm 
            productToEdit={productToEdit} 
            onSubmit={handleFormSubmit} 
            onCancel={() => setActiveSection('list')} 
          />
        ) : (
          /* Grid de Productos */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 flex flex-col hover:border-slate-600 transition shadow-lg">
                <div className="relative aspect-video w-full bg-gray-900">
                  <img 
                    src={product.images[0]} 
                    alt={product.title} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=Error+Image';
                    }}
                  />
                  <span className="absolute top-2 left-0 bg-red-900/80 backdrop-blur-md px-2 py-1 rounded text-xs text-white font-bold border border-indigo-500/30">
                    {product.category?.name || 'General'}
                  </span>
                </div>
                
                <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
                  <div>
                    <h3 className="font-bold text-slate-200 line-clamp-1">{product.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">{product.description}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                    <span className="text-xl font-black text-emerald-400">L. {product.price}</span>
                    <div className="flex space-x-1">
                      <button onClick={() => handleOpenEdit(product)} className="px-2.5 py-1.5 bg-blue-600/20 text-white border border-blue-500/30 rounded-md text-xs font-semibold hover:bg-amber-600 hover:text-white transition">
                        Editar
                      </button>
                      <button onClick={() => deleteProduct(product.id)} className="px-2.5 py-1.5 bg-red-500/30 text-white border border-red-500/30 rounded-md text-xs font-semibold hover:bg-red-600 hover:text-white transition">
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
import React, { useEffect, useState } from 'react';
import { Product } from '../../../models/Product';
import { useRouter } from 'next/router';

const AdminProductsPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchProducts = async () => {
            const response = await fetch('/api/products');
            const data = await response.json();
            setProducts(data);
            setLoading(false);
        };

        fetchProducts();
    }, []);

    const handleAddProduct = () => {
        router.push('/admin/products/add');
    };

    const handleEditProduct = (id: string) => {
        router.push(`/admin/products/edit/${id}`);
    };

    const handleDeleteProduct = async (id: string) => {
        await fetch(`/api/products/${id}`, {
            method: 'DELETE',
        });
        setProducts(products.filter(product => product._id !== id));
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Manage Products</h1>
            <button onClick={handleAddProduct} className="mb-4 bg-blue-500 text-white px-4 py-2 rounded">
                Add Product
            </button>
            <table className="min-w-full bg-white border border-gray-300">
                <thead>
                    <tr>
                        <th className="border-b-2 border-gray-300 px-4 py-2">Name</th>
                        <th className="border-b-2 border-gray-300 px-4 py-2">Price</th>
                        <th className="border-b-2 border-gray-300 px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product._id}>
                            <td className="border-b border-gray-300 px-4 py-2">{product.name}</td>
                            <td className="border-b border-gray-300 px-4 py-2">${product.price}</td>
                            <td className="border-b border-gray-300 px-4 py-2">
                                <button onClick={() => handleEditProduct(product._id)} className="text-blue-500">Edit</button>
                                <button onClick={() => handleDeleteProduct(product._id)} className="text-red-500 ml-4">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminProductsPage;
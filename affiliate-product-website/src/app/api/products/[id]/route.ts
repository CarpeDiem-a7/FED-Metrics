import { NextApiRequest, NextApiResponse } from 'next';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const {
        query: { id },
        method,
    } = req;

    await dbConnect();

    switch (method) {
        case 'GET':
            try {
                const product = await Product.findById(id);
                if (!product) {
                    return res.status(404).json({ message: 'Product not found' });
                }
                res.status(200).json(product);
            } catch (error) {
                res.status(500).json({ message: 'Error retrieving product', error });
            }
            break;

        case 'PUT':
            try {
                const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });
                if (!updatedProduct) {
                    return res.status(404).json({ message: 'Product not found' });
                }
                res.status(200).json(updatedProduct);
            } catch (error) {
                res.status(500).json({ message: 'Error updating product', error });
            }
            break;

        case 'DELETE':
            try {
                const deletedProduct = await Product.findByIdAndDelete(id);
                if (!deletedProduct) {
                    return res.status(404).json({ message: 'Product not found' });
                }
                res.status(204).json({});
            } catch (error) {
                res.status(500).json({ message: 'Error deleting product', error });
            }
            break;

        default:
            res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
            res.status(405).end(`Method ${method} Not Allowed`);
            break;
    }
}
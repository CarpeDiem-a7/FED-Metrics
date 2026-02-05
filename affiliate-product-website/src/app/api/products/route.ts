import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';

export async function GET(request: Request) {
    await dbConnect();
    const products = await Product.find({});
    return NextResponse.json(products);
}

export async function POST(request: Request) {
    await dbConnect();
    const body = await request.json();
    const newProduct = new Product(body);
    await newProduct.save();
    return NextResponse.json(newProduct, { status: 201 });
}

export async function PUT(request: Request) {
    await dbConnect();
    const body = await request.json();
    const { id } = body;

    const updatedProduct = await Product.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json(updatedProduct);
}

export async function DELETE(request: Request) {
    await dbConnect();
    const { id } = request.json();
    await Product.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Product deleted' });
}
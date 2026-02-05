import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Affiliate from '@/models/Affiliate';

export async function GET(request: Request, { params }: { params: { id: string } }) {
    await dbConnect();
    
    const { id } = params;

    try {
        const affiliate = await Affiliate.findById(id);
        if (!affiliate) {
            return NextResponse.json({ message: 'Affiliate not found' }, { status: 404 });
        }
        return NextResponse.json(affiliate);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching affiliate' }, { status: 500 });
    }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    await dbConnect();
    
    const { id } = params;
    const data = await request.json();

    try {
        const updatedAffiliate = await Affiliate.findByIdAndUpdate(id, data, { new: true });
        if (!updatedAffiliate) {
            return NextResponse.json({ message: 'Affiliate not found' }, { status: 404 });
        }
        return NextResponse.json(updatedAffiliate);
    } catch (error) {
        return NextResponse.json({ message: 'Error updating affiliate' }, { status: 500 });
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    await dbConnect();
    
    const { id } = params;

    try {
        const deletedAffiliate = await Affiliate.findByIdAndDelete(id);
        if (!deletedAffiliate) {
            return NextResponse.json({ message: 'Affiliate not found' }, { status: 404 });
        }
        return NextResponse.json({ message: 'Affiliate deleted successfully' });
    } catch (error) {
        return NextResponse.json({ message: 'Error deleting affiliate' }, { status: 500 });
    }
}
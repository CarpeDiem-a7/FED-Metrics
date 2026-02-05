import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Affiliate from '@/models/Affiliate';

export async function GET() {
    await dbConnect();
    const affiliates = await Affiliate.find({});
    return NextResponse.json(affiliates);
}

export async function POST(request: Request) {
    await dbConnect();
    const data = await request.json();
    const newAffiliate = new Affiliate(data);
    await newAffiliate.save();
    return NextResponse.json(newAffiliate, { status: 201 });
}
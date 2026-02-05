import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Commission from '@/models/Commission';

export async function GET() {
    await dbConnect();
    const commissions = await Commission.find({});
    return NextResponse.json(commissions);
}

export async function POST(request: Request) {
    await dbConnect();
    const data = await request.json();
    const newCommission = new Commission(data);
    await newCommission.save();
    return NextResponse.json(newCommission, { status: 201 });
}
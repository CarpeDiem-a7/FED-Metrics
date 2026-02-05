import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: Request) {
    const { email, password } = await request.json();

    await connectToDatabase();

    const user = await User.findOne({ email });
    if (!user) {
        return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    // Here you would typically create a session or a JWT token
    return NextResponse.json({ message: 'Login successful', user: { id: user._id, email: user.email } });
}
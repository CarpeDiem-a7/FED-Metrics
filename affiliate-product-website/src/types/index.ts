// This file exports TypeScript types and interfaces used throughout the application.

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    affiliateLink: string;
}

export interface Affiliate {
    id: string;
    name: string;
    link: string;
    createdAt: Date;
}

export interface Commission {
    id: string;
    affiliateId: string;
    productId: string;
    amount: number;
    date: Date;
}

export interface User {
    id: string;
    username: string;
    email: string;
    password: string; // In a real application, avoid exposing passwords
    createdAt: Date;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}
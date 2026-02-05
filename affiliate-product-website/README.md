# Affiliate Product Website

This project is an affiliate product website built using Next.js, TypeScript, Tailwind CSS, Node.js, and MongoDB. It allows users to browse and manage affiliate products, track commissions, and manage affiliate links.

## Features

- **User Authentication**: Users can register and log in to access their dashboard.
- **Product Management**: Admins can add, edit, and delete products.
- **Affiliate Link Management**: Users can create and manage their affiliate links.
- **Commission Tracking**: Users can view their commission records and referral information.
- **Responsive Design**: The website is built with Tailwind CSS for a responsive and modern UI.

## Technologies Used

- **Next.js**: A React framework for building server-side rendered applications.
- **TypeScript**: A superset of JavaScript that adds static types.
- **Tailwind CSS**: A utility-first CSS framework for styling.
- **Node.js**: A JavaScript runtime for building server-side applications.
- **MongoDB**: A NoSQL database for storing product and user data.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd affiliate-product-website
   ```

3. Install the dependencies:

   ```
   npm install
   ```

4. Create a `.env.local` file in the root directory and add your MongoDB connection string:

   ```
   MONGODB_URI=<your-mongodb-connection-string>
   ```

5. Run the development server:

   ```
   npm run dev
   ```

6. Open your browser and navigate to `http://localhost:3000`.

## Directory Structure

```
affiliate-product-website
├── src
│   ├── app
│   ├── components
│   ├── lib
│   ├── models
│   └── types
├── public
├── .env.local
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Usage

- Visit the homepage to view trending affiliate products.
- Users can register or log in to access their dashboard.
- Admins can manage products and affiliates from the admin panel.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.
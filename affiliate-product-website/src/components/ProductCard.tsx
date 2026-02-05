import React from 'react';

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  affiliateLink: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, title, description, imageUrl, price, affiliateLink }) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg">
      <img className="w-full" src={imageUrl} alt={title} />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{title}</div>
        <p className="text-gray-700 text-base">{description}</p>
        <p className="text-gray-900 font-bold text-xl">${price.toFixed(2)}</p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <a href={affiliateLink} target="_blank" rel="noopener noreferrer" className="inline-block bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Buy Now
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
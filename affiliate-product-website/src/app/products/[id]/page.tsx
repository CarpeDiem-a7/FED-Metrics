import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { Product } from '../../../models/Product';
import mongoose from 'mongoose';

interface ProductPageProps {
  product: Product | null;
}

const ProductPage: React.FC<ProductPageProps> = ({ product }) => {
  const router = useRouter();
  const { id } = router.query;

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <img src={product.imageUrl} alt={product.name} className="w-full h-auto" />
      <p className="mt-4 text-lg">{product.description}</p>
      <p className="mt-2 text-xl font-semibold">Price: ${product.price}</p>
      <a href={product.affiliateLink} className="mt-4 inline-block bg-blue-500 text-white py-2 px-4 rounded">
        Buy Now
      </a>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  
  await mongoose.connect(process.env.MONGODB_URI!);
  
  const product = await Product.findById(id).exec();
  
  return {
    props: {
      product: JSON.parse(JSON.stringify(product)),
    },
  };
};

export default ProductPage;
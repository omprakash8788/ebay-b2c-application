
import { useAppSelector } from "../app/hooks";
import ProductItem from "./ProductItem";
import Title from "./Title";

interface RelatedProductProps {
  category: string;
  subCategory: string;
}

const RelatedProduct = ({
  category,
  subCategory,
}: RelatedProductProps) => {
  const products = useAppSelector(
    (state) => state.shop.products
  );

  const related = products
    .filter(
      (item) =>
        item.category === category &&
        item.subCategory === subCategory
    )
    .slice(0, 5); 

  return (
    <div className="my-24">
     <div className="text-center text-3xl py-2">
        <Title text1="Related" text2="Products"/>
     </div>
     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {
            related.map((item)=>(
                <ProductItem
                    key={item._id}
                   productData={item}
                />
            ))
        }
     </div>
    </div>
  );
};

export default RelatedProduct;

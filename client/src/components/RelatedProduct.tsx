
import { useAppSelector } from "../app/hooks";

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
    <div>
     hello
    </div>
  );
};

export default RelatedProduct;

import { useParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import { useEffect, useState } from "react";

const Product = () => { 
  const { productId } = useParams();
  const products = useAppSelector((state) => state.shop.products);

  const [image, setImage] = useState<string | null>(null);

  const productData = products.find((item) => item._id === productId);

  //  const image = productData?.image?.[0] ?? "";

  useEffect(() => {
    setImage(productData?.image?.[0] ?? null);
  }, [productId, productData?.image]);

  return productData ? (
    <div>
      <div className="pt-10 transition-opacity ease-in duration-500 opacity-100">
        <div className="flex gap-12 flex-col sm:flex-row">
          <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
            <div className="flex flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
              {productData.image.map((item, index) => (
                <img
                  onClick={() => setImage(item)}
                  src={item}
                  key={index}
                  alt="img"
                  className="w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer"
                />
              ))}
            </div>
            {/* right side img */}
            <div className="w-full sm:w-[80%]">
              <div className="w-full sm:w-[80%]">
                {image ? (
                  <img className="w-full h-auto" src={image} alt="Product" />
                ) : (
                  <p>Image not available</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="opacity-0">No data</div>
  );
};

export default Product;


### below complete code 

```
import { useParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import { useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Product = () => {
  const { productId } = useParams();
  const products = useAppSelector((state) => state.shop.products);

  const currency = useAppSelector((state) => state.shop.currency);

  const [image, setImage] = useState<string | null>(null);

  const [size, setSize] = useState("");

  const productData = products.find((item) => item._id === productId);

  useEffect(() => {
    setImage(productData?.image?.[0] ?? null);
  }, [productId, productData?.image]);

  return productData ? (
    <div className="pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex gap-12 flex-col sm:flex-row">
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                alt="img"
                className="w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer"
              />
            ))}
          </div>
          {/* right side img */}
          <div className="w-full sm:w-[80%]">
            {image ? (
              <img className="w-full h-auto" src={image} alt="Product" />
            ) : (
              <p>Image not available</p>
            )}
          </div>
        </div>
        {/* Product Details */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img className="w-3.5" src={assets.star_icon} alt="icon" />
            <img className="w-3.5" src={assets.star_icon} alt="icon" />
            <img className="w-3.5" src={assets.star_icon} alt="icon" />
            <img className="w-3.5" src={assets.star_icon} alt="icon" />
            <img className="w-3.5" src={assets.star_icon} alt="icon" />
            <p className="pl-2">(890)</p>
          </div>
          <p className="mt-5 text-3xl font-medium">
            {currency} {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`rounded cursor-pointer py-2 px-4 ${item === size ? "border-blue-600 bg-blue-200 border-2" : "border-none  bg-gray-100"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          {/* btn */}
          <button className="bg-blue-600 text-white px-8 py-3 text-sm active:bg-green-900 rounded cursor-pointer">
            Add To Cart
          </button>
          <hr className="mt-8 sm:w-4/5 border-gray-300" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>
      {/* review section */}
      <div className="mt-20">
        <div className="flex">
          <b className="border border-gray-300 px-4 py-3 text-sm">Description</b>
          <p className="border border-gray-300 px-4 py-3 text-sm">Reviews(890)</p>
        </div>
        <div className="flex flex-col gap-4 border border-gray-300 px-6 py-6 text-sm text-gray-600">
          <p>
            An ecommerce website is an online plateform that facilitates the
            buying and sealing products online.
          </p>
          <p>
            Ecommerce website typically display products or services along with
            details{" "}
          </p>
        </div>
      </div>
    </div>
  ) : (
    <div className="opacity-0">No data</div>
  );
};

export default Product;

```

import { useMemo } from "react";
import { useAppSelector } from "../app/hooks";
import Title from "../components/Title";
import { assets } from "../assets/assets";

interface CartItem {
  _id: string;
  size: string;
  quantity: number;
}

const Cart = () => {
  const { products, currency, cartItems } = useAppSelector(
    (state) => state.shop,
  );

  const cartData = useMemo(() => {
    const tempData: CartItem[] = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }
    return tempData;
  }, [cartItems]);

  console.log(cartData);

  return (
    <div className="pt-14">
      <div className="text-2xl mb-3">
        <Title text1="Your" text2="Cart" />
      </div>
      <div>
        {cartData.map((item, index) => {
          const productData = products.find(
            (product) => product._id === item._id,
          );
          return (
            <div
              key={index}
              className="py-4 border-t border-gray-200 text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
            >
              <div className="flex items-start gap-6">
                <img
                  className="w-16 sm:w-20"
                  src={productData?.image[0]}
                  alt="img"
                />
                <div>
                  <p className="text-sm font-extrabold sm:text-lg">
                    {productData?.name}
                  </p>
                  <div className="flex items-center gap-5 mt-2">
                    <p>
                      {currency} {productData?.price}
                    </p>
                    <p className="px-2 sm:px-3 sm:py-1 border bg-blue-200 border-green-500 rounded">
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>
              <input type="number" min={1} defaultValue={item.quantity} className="border-2 border-gray-400 max-w-0 sm:max-w-20 px-1 sm:px-2 py-1" />
              <img src={assets.bin_icon} alt="del" className="w-4 mr-4 sm:w-5 cursor-pointer" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cart;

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


### After that for delete icon create function inside shopSlice.ts

```
  updateQuantity:(state, action:PayloadAction<{itemId:string, size:string, quantity:number}>)=>{
          const {itemId, size, quantity} = action.payload;

          if(state.cartItems[itemId]?.[size]!==undefined){
            state.cartItems[itemId][size]=quantity
          }
        }

```

### After that open cart.tsx again

### Complete code 

```
import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import { updateQuantity } from "../features/shop/shopSlice";

interface CartItem {
  _id: string;
  size: string;
  quantity: number;
}

const Cart = () => {
  const { products, currency, cartItems } = useAppSelector(
    (state) => state.shop,
  );

  const dispatch = useAppDispatch();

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

  // console.log(cartData);

  const handleUpdateQuantity = (
    itemId: string,
    size: string,
    quantity: number,
  ) => {
    dispatch(
      updateQuantity({
        itemId,
        size,
        quantity,
      }),
    );
  };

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
              <div className="flex w-22 font-extrabold border-2 items-center gap-3 border-blue-500 rounded-full px-2 py-1">
                {/* Decrease quantity */}
                <button
                  onClick={() =>
                    handleUpdateQuantity(item._id, item.size, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                  className="text-lg cursor-pointer font-semibold disabled:opacity-30"
                >
                  −
                </button>

                {/* Current quantity */}
                <span className="min-w-5 text-center">{item.quantity}</span>

                {/* Increase quantity */}
                <button
                  onClick={() =>
                    handleUpdateQuantity(item._id, item.size, item.quantity + 1)
                  }
                  className="text-lg font-semibold"
                >
                  +
                </button>
              </div>
              <img
                onClick={() => handleUpdateQuantity(item._id, item.size, 0)}
                src={assets.bin_icon}
                alt="del"
                className="w-4 mr-4 sm:w-5 cursor-pointer"
              /> 
            </div>
          );
        })}
      </div>
         <div className="flex justify-end my-20">
        <div className="w-full sm:w-112.5">
          <CartTotal/>
          <div className="w-full text-end">
            <button onClick={()=>navigate("/place-order")} className="bg-blue-500 text-white text-sm my-8 px-8 py-3 rounded border-2 border-yellow-200 cursor-pointer">Process To Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

```
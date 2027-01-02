```
const CartTotal = () => {
  return (
    <div>
      CartTotal
    </div>
  )
}

export default CartTotal 

```

### before that, ket create logic


### Open shopSlice.ts

```
const getCartAmount =(cartItems:CartItems, productsList: typeof products):number=>{
      let totalAmount =0;
      for(const itemId in cartItems){
         const itemInfo = productsList.find((product)=>product._id===itemId);
         if(!itemInfo){
          continue;
         }
         for(const size in cartItems[itemId]){
             try {
              if(cartItems[itemId][size]>0){
                totalAmount += itemInfo.price * cartItems[itemId][size];
              }
              
             } catch (error) {
               console.log(error)
             }
         }
      }
      return totalAmount;
}

export {getCartCount, getCartAmount};

```

### After that open CartTotal.tsx

Note - render inside Cart.tsx

```
import { useAppSelector } from "../app/hooks";
import { getCartAmount } from "../features/shop/shopSlice";
import Title from "./Title";

const CartTotal = () => {
  const {currency, delivery_fee, cartItems, products } = useAppSelector(
    (state) => state.shop,
  );

  const subtotal = getCartAmount(cartItems, products);

  const total = subtotal ===0 ? 0 : subtotal + delivery_fee;




  return <div className="w-full">
    <div className="text-2xl">
        <Title text1="Cart" text2="Totals"/>
    </div>
    <div className="flex flex-col gap-3 mt-2 text-sm">
        <div className="flex justify-between">
            <p>SubTotal</p>
            <p>{currency} {subtotal}..00</p>
        </div>
        <hr />
        <div className="flex justify-between">
            <p>Shipping Fee</p>
            <p>{currency} {delivery_fee}.00</p>
        </div>
        <hr />
        <div className="flex justify-between">
            <b>Total</b>
            <b>{currency} {total}.00</b>
        </div>
    </div>
  </div>;
};

export default CartTotal;

```

### After that create "payment button" (inside Cart.tsx)

```
  const navigate = useNavigate()

  
   <div className="flex justify-end my-20">
        <div className="w-full sm:w-112.5">
          <CartTotal/>
          <div className="w-full text-end">
            <button onClick={()=>navigate("/place-order")} className="bg-blue-500 text-white text-sm my-8 px-8 py-3 rounded border-2 border-yellow-200 cursor-pointer">Process To Checkout</button>
          </div>
        </div>
      </div>

```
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

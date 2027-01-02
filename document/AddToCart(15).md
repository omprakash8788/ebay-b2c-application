 
### add inside shopSlice.ts

addToCart:(state, action:PayloadAction<{itemId:string; size:string}>)=>{
            const {itemId, size} = action.payload;
              if(state.cartItems[itemId]){
                if(state.cartItems[itemId][size]){
                    state.cartItems[itemId][size] +=1
                }else{
                    state.cartItems[itemId][size]=1
                }
              }else{
                state.cartItems[itemId]={}
                state.cartItems[itemId][size]=1;
              }

        }


  export const {setSearch, setShowSearch, addToCart} = shopSlice.actions; 


### After that implement inside Product.tsx

  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }

    if (!productData?._id) {
      toast.error("Product not found");
      return;
    }
    dispatch(addToCart({ itemId: productData?._id, size: size }));
  };

     {/* btn */}
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 text-white px-8 py-3 text-sm active:bg-green-900 rounded cursor-pointer"
          >
            Add To Cart
          </button> 

### After that write logic for getCartCount inside shopSlice.ts

```
const getCartCount = (cartItems: CartItems): number => {
  let totalCount = 0;

  for (const itemId in cartItems) {
    for (const size in cartItems[itemId]) {
      try {
        if (cartItems[itemId][size] > 0) {
          totalCount += cartItems[itemId][size];
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  return totalCount;
};



export {getCartCount};
```




### Then implement inside Navabr.tsx

const Navbar = () => {
  const dispatch = useAppDispatch();
  const [visible, setVisible] = useState(false);

  const cartItems = useAppSelector((state)=>state.shop.cartItems);
 
  const cartCount = getCartCount(cartItems);

 <p className="absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 border-r-red-500 border-l-yellow-500 border-t-green-500 border-b-blue-500 border bg-black text-white aspect-square rounded-full text-[8px]">
            {cartCount}
          </p>

---

### After that design Cart Page 



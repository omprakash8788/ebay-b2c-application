import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { products } from "../../assets/assets";


interface CartItems {
  [itemId: string]: {
    [size: string]: number;
  };
}
 


interface shopState {
    products: typeof products;
    currency: string;
    delivery_fee: number;
    search: string;
    showSearch: boolean;
    cartItems: CartItems;
}

const initialState: shopState = {
    products: products,
    currency: "$",
    delivery_fee: 10,

    // Search state
    search: "",
    showSearch: false,

    cartItems:{}

}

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
 

const shopSlice = createSlice({
    name: "shop",
    initialState,
    reducers: {
        setSearch: (state, action: PayloadAction<string>) => {
            state.search = action.payload;
        },
        setShowSearch: (state, action: PayloadAction<boolean>) => {
            state.showSearch = action.payload;
        },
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

        },
        updateQuantity:(state, action:PayloadAction<{itemId:string, size:string, quantity:number}>)=>{
          const {itemId, size, quantity} = action.payload;

          if(state.cartItems[itemId]?.[size]!==undefined){
            state.cartItems[itemId][size]=quantity
          }
        }

    }
})



export const {setSearch, setShowSearch, addToCart, updateQuantity} = shopSlice.actions;

export {getCartCount, getCartAmount};

export default shopSlice.reducer;


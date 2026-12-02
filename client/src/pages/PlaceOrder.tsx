import { assets } from "../assets/assets"
import CartTotal from "../components/CartTotal"
import Title from "../components/Title"


const PlaceOrder = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]">
      <div className="flex flex-col gap-4 w-full sm:max-w-120">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1="Delivery" text2="Information"/>
        </div>
        <div className="flex gap-3">
          <input type="text" placeholder="First Name" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
          <input type="text" placeholder="Last Name" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
        </div>
        <input type="email" placeholder="Enter Your Email" className="border border-blue-500 rounded py-1.5 px-3 w-full" />
                <input type="text" placeholder="Street" className="border border-blue-500 rounded py-1.5 px-3 w-full" />
                    <div className="flex gap-3">
          <input type="text" placeholder="City" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
          <input type="text" placeholder="State" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
        </div>
                <div className="flex gap-3">
          <input type="number" placeholder="Zipcode" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
          <input type="text" placeholder="Country" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
        </div>
        <input type="number" placeholder="Phone" className="border border-blue-500 rounded py-1.5 px-3 w-full"/>
      </div>
      <div className="mt-8">
         <div className="mt-8 min-w-80">
           <CartTotal/>
         </div>
         <div className="mt-12">
          <Title text1="Payment" text2="Method"/>
          <div className="flex gap-3 flex-col lg:flex-row">
            <div className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
              <img src={assets.stripe_logo} alt="logo" className="h-5 mx-4" />
            </div>
                        <div className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
              <img src={assets.razorpay_logo} alt="logo" className="h-5 mx-4" />
            </div>

                        <div className="flex items-center gap-3 border p-2 px-3 cursor-pointer">
              <p className={`min-w-3.5 h-3.5 border rounded-full`}></p>
             <p className="text-gray-500 text-sm font-medium mx-4">Cash On Delivery</p>
            </div>
          </div>
         </div>
      </div>
    </div>
  )
}

export default PlaceOrder
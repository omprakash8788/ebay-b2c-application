import { useState } from "react";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");

  const navigate = useNavigate();

  return (
    <div className="flex flex-col bg-gray-100 rounded mt-0.5 p-4 lg:flex-row  gap-8 lg:gap-12 pt-5 sm:pt-10 lg:pt-14">
      <div className="flex flex-col gap-4 w-full lg:max-w-120">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1="Delivery" text2="Information" />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="First Name"
            className="border border-blue-500 rounded py-1.5 px-3 w-full"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="border border-blue-500 rounded py-1.5 px-3 w-full"
          />
        </div>
        <input
          type="email"
          placeholder="Enter Your Email"
          className="border border-blue-500 rounded py-1.5 px-3 w-full"
        />
        <input
          type="text"
          placeholder="Street"
          className="border border-blue-500 rounded py-1.5 px-3 w-full"
        />
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="City"
            className="border border-blue-500 rounded py-1.5 px-3 w-full"
          />
          <input
            type="text"
            placeholder="State"
            className="border border-blue-500 rounded py-1.5 px-3 w-full"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="number"
            placeholder="Zipcode"
            className="border border-blue-500 rounded py-1.5 px-3 w-full"
          />
          <input
            type="text"
            placeholder="Country"
            className="border border-blue-500 rounded py-1.5 px-3 w-full"
          />
        </div>
        <input
          type="number"
          placeholder="Phone"
          className="border border-blue-500 rounded py-1.5 px-3 w-full"
        />
      </div>
      <div className="w-full lg:flex-1 mt-4 lg:mt-3">
        <div className="mt-4 lg:mt-8 w-full max-w-full">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1="Payment" text2="Method" />
          <div className="flex gap-3 flex-col sm:flex-row flex-wrap">
            <div
              onClick={() => setMethod("stripe")}
              className="flex items-center gap-3 border border-blue-500 rounded p-2 px-3 cursor-pointer w-full sm:w-auto"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-blue-500 rounded-full ${method === "stripe" ? "bg-green-500" : ""}`}
              ></p>
              <img src={assets.stripe_logo} alt="logo" className="h-5 mx-4" />
            </div>
            <div
              onClick={() => setMethod("razorpay")}
              className="flex items-center gap-3 border border-blue-500 rounded p-2 px-3 cursor-pointer w-full sm:w-auto"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-blue-500 rounded-full ${method === "razorpay" ? "bg-green-500" : ""}`}
              ></p>
              <img src={assets.razorpay_logo} alt="logo" className="h-5 mx-4" />
            </div>

            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border border-blue-500 rounded p-2 px-3 cursor-pointer w-full sm:w-auto"
            >
              <p
                className={`min-w-3.5 h-3.5 border border-blue-500 rounded-full ${method === "cod" ? "bg-green-500" : ""}`}
              ></p>
              <p className="text-gray-500 text-sm font-medium mx-4">
                Cash On Delivery
              </p>
            </div>
          </div>
          {/* Next section */}
          <div className="w-full text-end mt-8">
            <button
              onClick={() => navigate("/orders")}
              className="bg-blue-500 text-white px-16 py-3 text-sm rounded border-2 border-amber-300 hover:bg-blue-700 cursor-pointer"
            >
              Place Order 
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;

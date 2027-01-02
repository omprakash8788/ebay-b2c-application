import { useAppSelector } from "../app/hooks"
import Title from "../components/Title"

const Order = () => {
  const {products, currency} = useAppSelector((state)=>state.shop)

  return (
    <div className="pt-16">
      <div className="text-2xl">
        <Title text1="My" text2="Orders"/>
      </div>
      <div>
        {
          products.slice(1,4).map((item, index)=>(
            <div key={index} className="py-4 border-b border-gray-200 text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
               <div className="flex items-start gap-6 text-sm">
                 <img src={item.image[0]} alt="img" className="w-16" />
                 <div>
                  <p className="sm:text-base font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 mt-2 text-base text-gray-700">
                    <p className="text-lg">{currency} {item.price}</p>
                    <p>Quantity : 1</p>
                    <p>Size: M</p>
                  </div>
                  <p className="mt-2">
                    Date: <span className="text-gray-400">25, Aug, 2024</span>
                  </p>
                 </div>
               </div>
               {/*  */}
               <div className="md:w-1/2  flex  justify-between">
                 <div className="flex items-center gap-2">
                  <p className="min-w-2 h-2 rounded-full bg-green-500"></p>
                  <p>Ready to ship</p>
                 </div>
                 <button className="border px-4 py-2 sm-sm font-medium rounded-sm border-blue-600 cursor-pointer">Track Order</button>
               </div>
            </div> 
          ))
        }
      </div>
    </div>
  )
}

export default Order

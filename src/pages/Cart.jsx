import { Link } from 'react-router';
import { useCart } from '../CartContext'
import { HiMiniShoppingBag } from "react-icons/hi2";


function Cart() {

  const { orderCount, storeOrderId, setStoreOrderId, setOrderCount } = useCart()

  return (
    <section className="bg-amber-200 max-w-200 mx-auto flex flex-col justify-center items-center py-12  ">
      
        {orderCount 
          ? <>
            <h1 className=''>Your Cart</h1>
            <div className='flex flex-row'>

              <div className='flex flex-col gap-4'>
                {storeOrderId.map((item) => (
                  <div key={item} className='h-50 w-50 gap-4 flex flex-row bg-amber-500'></div>
                ))}
                <div>clear cart</div>  
              </div>

              <div>Summary</div>  
            </div>
          </>
            
          : <div className='flex flex-col gap-2 items-center'>
              <div><HiMiniShoppingBag size={68} strokeWidth={0.5}   /></div>
              <h2 className='font-(family-name:--font-heading) text-2xl font-semibold '>Your cart is empty</h2>
              <p className='text-sm text-gray-500'>Looks like you haven't added anything yet.</p>
              <Link 
                to='/collection' 
                className='w-fit h-fit px-3 py-2 text-sm cursor-pointer rounded-sm bg-black text-white transition-[background-color,color,translate] duration-300 ease-in-out hover:bg-amber-500 hover:text-black '
              >
                Browse collection 
              </Link> 

            </div>
        }    
      
      
    </section>
  )
}

export default Cart 
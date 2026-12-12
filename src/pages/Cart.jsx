import { Link } from 'react-router';
import { useCart } from '../CartContext'
import { HiMiniShoppingBag } from "react-icons/hi2";
import { TiDeleteOutline } from "react-icons/ti";
// import { FiPlus, FiMinus } from 'react-icons/fi'
import { BsPlus } from "react-icons/bs";
import { HiMiniMinusSmall } from "react-icons/hi2";





function Cart() {

  const { storeOrderId, setStoreOrderId, changeQty, totalItems, totalPrice } = useCart()


  return (
    <section className="w-80 md:w-120 lg:w-240 mx-auto flex flex-col py-8 md:py-12 gap-2 ">
      
        {totalItems 
          ? <>
            <h1 className='text-xl md:text-3xl font-semibold font-(family-name:--font-heading)'>Your Cart</h1>

            <div className='flex flex-col lg:flex-row gap-6'>

              <div className='flex flex-col md:flex-4 gap-4 text-sm mb-4'>
                {storeOrderId.map((item) => (
                  <div key={item.id} className='h-34 md:h-40  gap-3 flex flex-row bg-black rounded-lg p-4 lg:p-5'>
                    <img src={item.images[0]} alt={item.description} className='bg-white rounded-sm'/>
                    <div className='flex flex-col justify-center gap-2 text-white'>
                      <h3 className='font-(family-name:--font-heading) font-semibold text-lg lg:text-xl'>{item.title}</h3>
                      <span className='lg:text-lg text-amber-500'> {item.price}$ </span>
                      <div className='flex items-center gap-2 lg:gap-4'>
                        <button 
                          onClick={ () => changeQty(item.id, -1)}
                          className='flex items-center justify-center h-4 w-4 md:h-6 md:w-6 border border-gray-400 rounded-full cursor-pointer transition-all duration-200 ease-in-out hover:border-amber-500 hover:text-amber-500' >
                          <HiMiniMinusSmall className='w-full h-full' />
                        </button>

                        <span className='text-sm lg:text-base'> Quantity: {item.selectedQty}</span>

                        <button
                          onClick={() => changeQty(item.id, 1)} 
                          className='flex items-center justify-center h-4 w-4 md:h-6 md:w-6  border border-gray-400 rounded-full cursor-pointer transition-all duration-200 ease-in-out hover:border-amber-500 hover:text-amber-500'>
                          <BsPlus className='w-full h-full' />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => setStoreOrderId(prev => prev.filter(cartItem => cartItem.id !== item.id))}
                      className='w-fit self-center ml-auto text-white flex items-center gap-1'
                    >
                      <TiDeleteOutline className='text-amber-500 md:hidden' size={24} />
                      <span className='hidden md:inline text-gray-300 cursor-pointer transition-colors duration-200 ease-in-out hover:text-amber-500'>Remove</span>
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setStoreOrderId([])} 
                  className='w-fit px-4 py-2 rounded-md bg-red-700 text-white text-sm font-medium cursor-pointer transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700'>
                    Clear cart
                </button>  
              </div>

              <div className='bg-black text-white h-fit md:flex-2 text-sm lg:text-base flex flex-col justify-center rounded-lg gap-2 p-4 lg:p-6 font'>
                <div className='font-(family-name:--font-heading) font-semibold text-lg lg:text-xl mb-2'>
                  Order summary
                </div>
                <div className='flex flex-row justify-between text-gray-300'>
                  <div>items</div>
                  <div>{totalItems}</div>
                </div> 
                <div className='flex flex-row justify-between'>
                  <div>Total</div>
                  <div>{totalPrice.toFixed(2)}$</div>
                </div>
                <button className='bg-amber-400 text-black p-2 rounded-md  mt-4 lg:mt-6 cursor-pointer transiton-all ease-in-out duration-300 hover:brightness-80 hover:-translate-y-0.5'>
                  Checkout
                </button>
              </div> 
              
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




import { Link } from 'react-router';
import { useCart } from '../CartContext'
import { HiMiniShoppingBag } from "react-icons/hi2";
import { TiDeleteOutline } from "react-icons/ti";



function Cart() {

  const { storeOrderId, setStoreOrderId, changeQty, totalItems, totalPrice } = useCart()


  return (
    <section className="bg-amber-200 w-80 md:max-w-150 lg:max-w-260 mx-auto flex flex-col py-8 md:py-12 gap-2 ">
      
        {totalItems 
          ? <>
            <h1 className='text-xl md:text-3xl font-semibold font-(family-name:--font-heading)'>Your Cart</h1>

            <div className='flex flex-col md:flex-row bg-amber-100 gap-6'>

              <div className='flex flex-col md:flex-4 gap-4 text-sm'>
                {storeOrderId.map((item) => (
                  <div key={item.id} className='h-30 md:h-50  gap-3 flex flex-row bg-black rounded-sm p-4'>
                    <img src={item.images[0]} alt={item.description} className='bg-white rounded-sm'/>
                    <div className='flex flex-col justify-center gap-2 text-white'>
                      <h3 className='font-(family-name:--font-heading) font-semibold text-lg'>{item.title}</h3>
                      <span className=''> {item.price}$ </span>
                      <div className='flex items-center gap-2'>
                        <button 
                          onClick={ () => changeQty(item.id, -1)}
                          className='flex items-center justify-center h-4 w-4 border border-white rounded-full' >-</button>
                        <span>Quantity: {item.selectedQty}</span>
                        <button
                          onClick={() => changeQty(item.id, 1)} 
                          className='flex items-center justify-center h-4 w-4 border border-white rounded-full'>+</button>
                      </div>
                    </div>
                    <button
                      onClick={() => setStoreOrderId(prev => prev.filter(cartItem => cartItem.id !== item.id))}
                      className='w-fit self-center ml-auto text-white'><TiDeleteOutline className='text-amber-500' size={24}/></button>
                  </div>
                ))}
                <button
                  onClick={() => setStoreOrderId([])} 
                  className='bg-green-300 w-fit'>clear cart
                </button>  
              </div>

              <div className='bg-red-500 h-35 md:h-60 md:flex-2'>Summary
                <div className='flex flex-row justify-between'>
                  <div>items</div>
                  <div>{totalItems}</div>
                </div> 
                <div className='flex flex-row justify-between'>
                  <div>Total</div>
                  <div>{totalPrice.toFixed(2)}$</div>
                </div>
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




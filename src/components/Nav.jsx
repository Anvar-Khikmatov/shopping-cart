import { Link } from "react-router"
import { NavLink } from "react-router-dom"
import { FaOpencart } from "react-icons/fa";
import { useCart } from '../CartContext'


const linkClass = ({ isActive }) =>
  `pb-1 border-b-2 transition-colors duration-200 ease-in-out ${
    isActive
      ? "text-amber-500 border-amber-500"
      : "border-transparent hover:text-amber-500"
  }`


function Nav() {

  const { totalItems } = useCart()
  
  return ( 
    <>
      <header>
        <div className="relative w-full h-15 md:h-18 xl:h-22 3xl:h-24 flex flex-col items-center justify-center bg-yellow-500">
          <h1 className="font-(family-name:--font-heading) text-3xl font-semibold xl:text-5xl 3xl:text-7xl tracking-[0.2rem]">Velora</h1>
          <p className="text-[0.6rem] xl:text-xs tracking-[0.2rem] xl:tracking-[0.5rem]">EYEWEAR</p>
          <Link to="/cart">
            <span className="absolute right-6 lg:right-11 top-1/2 -translate-y-1/2 text-lg lg:text-3xl cursor-pointer  ">
              <button className="relative cursor-pointer"> 
                <FaOpencart /> 
                {totalItems <= 0 ? null : <span className="absolute flex items-center justify-center   -top-1 -right-1 lg:-right-2 h-3 w-3 lg:h-5 lg:w-5  rounded-full bg-black text-white text-[0.55rem] lg:text-sm"> {totalItems} </span>} 
              </button>
            </span>
          </Link>
        </div>
      </header>
      <nav className=" h-10 lg:h-12 3xl:h-14 bg-black text-white text-xs lg:text-sm 3xl:text-base flex gap-4 2xl:gap-6 justify-center items-center  ">        
        <NavLink className={linkClass} to="/home">HOME</NavLink>
        <NavLink className={linkClass} to="/collection">COLLECTION</NavLink>
        <NavLink className={linkClass} to="/cart">CART</NavLink>
        <NavLink className={linkClass} to="/about">ABOUT</NavLink>
      </nav>
    </>
  )
}

export default Nav 
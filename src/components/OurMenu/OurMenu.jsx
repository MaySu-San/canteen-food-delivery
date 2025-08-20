import React, { useState, useEffect } from 'react'
import axios from "axios";                           
import {useCart} from '../../CartContext/CartContext'
import { dummyMenuData } from "../../assets/OmDD";
import { FaMinus, FaPlus } from 'react-icons/fa';
// import { Link } from 'react-router-dom';
import  './OurMenu.css';
const categories=['Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Drinks', 'Burmese', 'Small_Bites'];


const OurMenu = () => {
        const [activeCategory, setActiveCategory] = useState(categories[0]);
          const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
          const [menuData, setMenuData] = useState({});

          useEffect(() => {
            const fetchMenu = async () => {
              try {
                const res = await axios.get("http://localhost:4000/api/items");
          
                // Group items by category
                const byCategory = res.data.reduce((acc, item) => {
                  const cat = item.category || "Uncategorized";
                  acc[cat] = acc[cat] || [];
                  acc[cat].push(item);
                  return acc;
                }, {});
          
                // ✅ Call setMenuData after grouping
                setMenuData(byCategory);
              } catch (err) {
                console.error("Failed to load menu items:", err);
              }
            };
          
            fetchMenu();
          }, []);
          
          // USE ID TO FIND AND UPDATE
          const getCartEntry = (id) => cartItems.find((ci) => ci.item._id === id);
          const getQuantity = (id) => getCartEntry(id)?.quantity || 0;
          
          // ITEMS TO DISPLAY
          const displayItems = (menuData[activeCategory] ?? []).slice(0, 12);
          
        
    return (
        
        <div className=' bg-gradient-to-br from-[#1a120b] via-[#2a1e14]  to-[#2a1e14]
     min-h-screen py-16 px-4 sm:px-6 lg:px-8'>
            <div className=' max-w-7xl mx-auto'>
                <h2 className='  text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-yellow-200
                 via-yellow-300 to-yellow-200'>
                        <span className='font-dancingscript block text-5xl md:text-7xl sm:text-6xl mb-2'>
                            Our Exquisite Menu
                        </span>
                        <span className=' block text-xl sm:text-2xl md:text-3xl font-cinzel mt-4 text-yellow-100/80'>
                            Discover a flavor explosion in every bite!
                        </span>
                </h2>
                <div className=' flex flex-wrap justify-center gap-4 mb-16'>
                        {categories.map(cat=>(
                            <button key={cat} onClick={()=>setActiveCategory(cat)}
                            className={`px-4 sm:px-6 py-2 rounded-full border-2 transition-all duration-300 transform font-cinzel text-sm sm:text-lg tracking-widest backdrop-blur-sm
                                ${activeCategory===cat? 'bg-gradient-to-r from-yellow-900/80 to-yellow-700/80 scale-105 shadow-xl shadow-yellow-900/30':
                                    ' bg-yellow-900/20 border-yellow-800/30 text-yellow-100/80 hover:bg-yellow-800/40 hover:scale-95'}`}
                                >
                                    {cat}
                            </button>
                        ))}
                </div>
    
                <div className=' grid grid-cols-1 gap-8 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4'>
                        {displayItems.map((item,i) => {
                            const cartEntry=getCartEntry(item._id);
                            const quantity=cartEntry?.quantity || 0
                            return(
                                <div key={item._id} className=' relative bg-yellow-900/20 rounded-2xl overflow-hidden border border-yellow-800/30
                                 backdrop-blur-sm flex flex-col transition-all duration-500'
                                 style={ {'--index':i}}
                                 >
                                    <div className=' relative h-48 sm:h-56 md:h-60 flex items-center justify-center bg-black/10'>
                                        <img src={item.imageUrl || item.image} alt={item.name} className=' max-h-full max-w-full object-contain transition-all duration-700'/>
                                    </div>
                                    <div className=' p-4 sm:p-6 flex flex-col flex-grow'>
                                        <div className=' absolute top-0 left-1/2 translate-x-1/2 w-16  h-1 bg-gradient-to-r from-transparent via-yellow-800/50
                                         to-transparent opacity-50 transition-all delay-300'/>
                                         <h3 className=' text-xl sm:text-2xl mb-2 font-[sacramento] italic text-yellow-100 transition-colors'>
                                            {item.name}
                                         </h3>
                                         <p className=' text-yellow-100/80 text-xs sm:text-sm mb-4 font-cinzel leading-relaxed'>
                                            {item.description}
                                         </p>
                                         <div className=' mt-auto flex items-center gap-4 justify-between'>
                                                <div className=' bg-yellow-100/10 backdrop-blur-sm px-3 py-1 rounded-2xl shadow-lg'>
                                                    <span className=' text-xl  text-yellow-300 font-dancingscript'>
                                                        {Number(item.price)} 
                                                    </span>
                                                </div>
                                                <div className=' flex items-center gap-2'>
                                                    {quantity>0?(
                                                        <>
                                                            <button className=' w-8 h-8 rounded-full bg-yellow-900/40 flex items-center justify-center hover:bg-yellow-800/50
                                                             transition-colors' onClick={() => 
                                                                quantity > 1?
                                                                  updateQuantity(cartEntry._id, quantity - 1):removeFromCart(cartEntry._id)
                                                                }
                                                              
                                                              >
                                                                <FaMinus className=' text-yellow-100' />
                                                            </button>
                                                            <span className=' w-8 text-center text-yellow-100'>
                                                                {quantity}
                                                            </span>
                                                            <button className=' w-8 h-8 rounded-full bg-yellow-900/40 flex items-center justify-center hover:bg-yellow-800/50 transition-colors'
                                                            onClick={()=>updateQuantity(cartEntry._id,quantity+1)}>
                                                                <FaPlus className=' text-yellow-100' />
                                                            </button>
                                                        </>
                                                    ):(
                                                            <button
                                                            onClick={() => addToCart(item,1)}
                                                            className=' bg-yellow-900/40 px-4 py-1.5 rounded-full font-cinzel text-xs uppercase sm:text-sm tracking-wider transition-transform
                                                             duration-300 hover:scale-110  hover:shadow-lg hover:shadow-yellow-900/20 relative overflow-hidden border border-yellow-800/50'>
                                                                <span className=' relative z-10  text-xs text-yellow-300'>Add to Cart</span>
                                                            </button>
                                                    )}
                                                </div>
                                         </div>
                                    </div>
    
    
                                </div>
                            )
                        })}
                </div>
                {/* <div className=' flex justify-center mt-16'>
                        <Link className=' bg-yellow-900/30 border-2 border-yellow-800/30 text-yellow-100 px-8 
                         sm:px-10 py-3 rounded-full font-cinzel uppercase tracking-widest transition-all duration-300 hover:bg-yellow-800/40
                          hover:text-yellow-50 hover:scale-105 hover:shadow-lg hover:shadow-yellow-900/20 backdrop-blur-sm' to='/menu'>
                            View Full Menu
                        </Link>
                </div> */}
    
            </div>
        </div>
      )
}

export default OurMenu
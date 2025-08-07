
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart}  from '../context/CartContext';

const Navbar = () => {

    const {cartItems} = useCart();

  return (
    <>
    <div className="navSection">
        <div className="title">
            <h2>E-Mart</h2>
        </div>
        <div className="search">
            <img src='./images/search.png' alt='search' width='24'/>
            
        </div>
        <div className="user">
            <div className="user-details">
                SignIN/SignUP
            </div>
            
            </div>
            <Link to = '/cart'>
             <div className="cart">
                 <img src='./images/cart.jpg' alt='cart' width= '24'/>
               <span>
                    {cartItems.length}
                 </span> 
                </div>
                </Link>
            
        </div>
     
     <div className='subMenu'>
        <ul>
            <Link to= '/mobiles' className='custom-link'>
            <li>Mobiles</li>
            </Link>
            <Link to= '/computers' className='custom-link'>
            <li>Computers</li>
            </Link>
             <Link to= '/ac' className='custom-link'>
            <li>ACS</li>
            </Link>
            <Link to= '/books' className='custom-link'>
    <li>Books</li>
    </Link>
    <Link to= '/fridge' className='custom-link'>
    <li>Fridges</li>
    </Link>
    <Link to='/furniture' className='custom-link'>
    <li>Furniture</li>
    </Link>
    <Link to='/kitchen' className='custom-link'>
    <li>Kitchen</li>
    </Link>
    <Link to= '/men' className='custom-link'>
    <li>Mens Wear</li>
    </Link>
    <Link to= '/speaker' className='custom-link'>
    <li>Speakers</li>
    </Link>
    <Link to='/tv' className='custom-link'>
    <li>TVs</li>
    </Link>
    <Link to= '/watch' className='custom-link'>
    <li>Watches</li>
    </Link>
    <Link to= '/woman' className='custom-link'>
    <li>Womans Wear</li>
    </Link> 
        </ul>
     </div>
     </>
  )
}

export default Navbar;

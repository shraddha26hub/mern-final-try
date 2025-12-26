import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import './Navbar.css';
import { StoreContext } from '../../context/StoreContext';

const Navbar = () => {
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className='navbar'>
      <img className='logo' src={assets.logo} alt="Logo" />
      <div className='cart-total'>Cart Total: ${getTotalCartAmount()}</div>
      <img className='profile' src={assets.profile_image} alt="Profile" />
    </div>
  );
};

export default Navbar;

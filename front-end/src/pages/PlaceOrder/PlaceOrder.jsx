import React, { useContext, useEffect, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);

  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data => ({ ...data, [name]: value }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    if (getTotalCartAmount() === 0 || loading) return;

    setLoading(true);

    const orderItems = food_list
      .filter(item => cartItems[item._id] > 0)
      .map(item => ({
        ...item,
        quantity: cartItems[item._id]
      }));

    const orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2,
    };

    try {
      const response = await axios.post(
        url + "/api/order/place",
        orderData,
        {
         
      headers: { Authorization: `Bearer ${token}` } // <-- Correct header here
        }
      );

      if (response.data.success) {
        window.location.replace(response.data.session_url);
      } else {
        alert("Payment session creation failed.");
      }
    } catch (err) {
      console.error("Error placing order:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (!token || getTotalCartAmount() === 0) {
      navigate('/cart');
    }
  }, [token, getTotalCartAmount, navigate]);

  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal === 0 ? 0 : 2;
  const total = subtotal + deliveryFee;

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input required name='firstName' value={data.firstName} onChange={onChangeHandler} type="text" placeholder='First name' />
          <input required name='lastName' value={data.lastName} onChange={onChangeHandler} type="text" placeholder='Last name' />
        </div>

        <div className="multi-fields">
          <input required name='email' value={data.email} onChange={onChangeHandler} type="email" placeholder='Email Address' />
          <input required name='street' value={data.street} onChange={onChangeHandler} type="text" placeholder='Street' />
        </div>

        <div className="multi-fields">
          <input required name='city' value={data.city} onChange={onChangeHandler} type="text" placeholder='City' />
          <input required name='state' value={data.state} onChange={onChangeHandler} type="text" placeholder='State' />
        </div>

        <div className="multi-fields">
          <input required name='zipcode' value={data.zipcode} onChange={onChangeHandler} type="text" placeholder='Zip Code' pattern="\d{5,6}" title="Enter a valid ZIP code" />
          <input required name='country' value={data.country} onChange={onChangeHandler} type="text" placeholder='Country' />
        </div>

        <input required name='phone' value={data.phone} onChange={onChangeHandler} type="tel" placeholder='Phone' pattern="[0-9]{10,15}" title="Enter a valid phone number" />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div className="cart-totals-details">
            <p>Subtotal</p>
            <p>₹{subtotal}</p>
          </div>
          <hr />
          <div className="cart-totals-details">
            <p>Delivery Fee</p>
            <p>₹{deliveryFee}</p>
          </div>
          <hr />
          <div className="cart-totals-details">
            <b>Total</b>
            <b>₹{total}</b>
          </div>
          <button type="submit" disabled={loading || subtotal === 0}>
            {loading ? "Processing..." : "PROCEED TO PAYMENT"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;

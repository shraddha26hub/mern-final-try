import React, { useContext, useEffect } from 'react';
import './Verify.css';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success") || "false";  // ensure string
  const orderId = searchParams.get("orderId");
  const { url } = useContext(StoreContext);
  const navigate = useNavigate();

  const verifyPayment = async () => {
    try {
      const response = await axios.post(`${url}/api/order/verify`, {
        success,
        orderId
      });

      console.log("🔁 Backend verify response:", response.data);

      if (response.data.success) {
        navigate("/myOrders");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("❌ Verification error:", error.response?.data || error.message);
      navigate("/");
    }
  };

  useEffect(() => {
    if (orderId) {
      verifyPayment();
    } else {
      // If no orderId, redirect home immediately
      navigate("/");
    }
    // eslint-disable-next-line
  }, [orderId]);

  return (
    <div className='verify'>
      <div className="spinner"></div>
    </div>
  );
};

export default Verify;

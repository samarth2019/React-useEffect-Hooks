import React, { useState } from "react";
import { useCart } from "../context/CartContext";

const PaymentPage: React.FC = () => {
  const { state } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const [isPaid, setIsPaid] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const handlePayment = () => {
    if (paymentMethod === "card" && (!cardDetails.number || !cardDetails.cvv)) {
      alert("Please fill in all required card details.");
      return;
    }
    setIsPaid(true);
  };

  if (isPaid) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh', 
        textAlign: 'center' 
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#28a745', marginBottom: '12px' }}>
          ✅ Payment Successful!
        </h2>
        <p style={{ color: '#666' }}>Thank you for your purchase.</p>
      </div>
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: '24px' 
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '600px', 
        backgroundColor: 'white',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
        borderRadius: '16px',
        padding: '24px'
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>Payment Page</h2>

        {/* Order Summary */}
        <div style={{ 
          marginBottom: '24px', 
          backgroundColor: '#f8f9fa', 
          padding: '16px', 
          borderRadius: '12px' 
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '12px' }}>Order Summary</h3>
          {state.items.length > 0 ? (
            <>
              {state.items.map((item) => (
                <div key={item.id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  marginBottom: '8px',
                  color: '#666'
                }}>
                  <span>{item.title} (x{item.quantity})</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ 
                borderTop: '1px solid #ddd', 
                paddingTop: '8px', 
                marginTop: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 'bold'
              }}>
                <span>Total ({state.itemCount} items):</span>
                <span>${state.total}</span>
              </div>
            </>
          ) : (
            <p style={{ color: '#666' }}>No items in cart</p>
          )}
        </div>

        {/* Payment Method */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '500', marginBottom: '12px' }}>Select Payment Method</h3>
          <div style={{ display: 'flex', gap: '16px' }}>
            {["card", "paypal", "upi"].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: paymentMethod === method ? '#007bff' : 'transparent',
                  color: paymentMethod === method ? 'white' : '#007bff',
                  border: '1px solid #007bff',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  textTransform: 'uppercase'
                }}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        {/* Card Payment Form */}
        {paymentMethod === "card" && (
          <div style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '16px', 
            borderRadius: '12px', 
            marginBottom: '24px' 
          }}>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', color: '#333', marginBottom: '4px' }}>Name on Card</label>
              <input
                type="text"
                name="name"
                value={cardDetails.name}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
                placeholder="John Doe"
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', color: '#333', marginBottom: '4px' }}>Card Number</label>
              <input
                type="text"
                name="number"
                value={cardDetails.number}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '8px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
                placeholder="1234 5678 9012 3456"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: '#333', marginBottom: '4px' }}>Expiry Date</label>
                <input
                  type="text"
                  name="expiry"
                  value={cardDetails.expiry}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#333', marginBottom: '4px' }}>CVV</label>
                <input
                  type="password"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  placeholder="123"
                />
              </div>
            </div>
          </div>
        )}

        {/* PayPal / UPI Placeholder */}
        {paymentMethod === "paypal" && (
          <div style={{ 
            color: '#666', 
            backgroundColor: '#f8f9fa', 
            padding: '16px', 
            borderRadius: '12px',
            marginBottom: '24px'
          }}>
            You will be redirected to PayPal for payment.
          </div>
        )}
        {paymentMethod === "upi" && (
          <div style={{ 
            color: '#666', 
            backgroundColor: '#f8f9fa', 
            padding: '16px', 
            borderRadius: '12px',
            marginBottom: '24px'
          }}>
            Enter your UPI ID in the next step.
          </div>
        )}

        {/* Pay Now Button */}
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={handlePayment} 
            disabled={state.items.length === 0}
            style={{ 
              width: '100%', 
              padding: '12px 24px', 
              fontSize: '18px', 
              fontWeight: '600',
              backgroundColor: state.items.length === 0 ? '#ccc' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: state.items.length === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            Pay Now {state.items.length > 0 && `($${state.total})`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
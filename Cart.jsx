const Cart = ({ cart }) => {
  const handleBuy = () => {
    alert("Your order has been placed successfully 🎉");
  };

  return (
    <div className="cart">
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>No items added</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <p>
                {item.name} - ₹{item.price}
              </p>
            </div>
          ))}

        
          <button onClick={handleBuy}>
            🛍️ Buy Now
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;

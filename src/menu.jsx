import { useState } from 'react';
import { useAuth } from './AuthContext';

const menuItems = [
  { id: 1, name: '🍔 Burger', price: 500 },
  { id: 2, name: '🍕 Pizza', price: 1200 },
  { id: 3, name: '🍝 Pasta', price: 800 },
  { id: 4, name: '🍟 Fries', price: 300 }
];

export default function Menu() {
  const { user, login, logout, addToCart, cart, cartTotal } = useAuth();
  const [nameInput, setNameInput] = useState('');

  const handleLogin = () => {
    if (nameInput.trim()) {
      login(nameInput);
      setNameInput('');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    },
    wrapper: {
      maxWidth: 1000,
      margin: '0 auto'
    },
    title: {
      textAlign: 'center',
      color: 'white',
      fontSize: 42,
      fontWeight: 'bold',
      marginBottom: 30,
      textShadow: '2px 2px 10px rgba(0,0,0,0.3)'
    },
    loginBox: {
      background: 'white',
      padding: 30,
      borderRadius: 15,
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      textAlign: 'center',
      marginBottom: 30
    },
    input: {
      padding: '12px 16px',
      fontSize: 16,
      border: '2px solid #667eea',
      borderRadius: 8,
      marginRight: 10,
      width: 250,
      outline: 'none'
    },
    button: {
      padding: '12px 24px',
      fontSize: 16,
      background: '#667eea',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      cursor: 'pointer',
      fontWeight: 'bold',
      transition: '0.3s'
    },
    header: {
      background: 'white',
      padding: 20,
      borderRadius: 15,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 30,
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
    },
    main: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 30
    },
    card: {
      background: 'white',
      padding: 20,
      borderRadius: 15,
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
      marginBottom: 15,
      transition: 'transform 0.2s'
    },
    addBtn: {
      padding: '10px 20px',
      background: user ? '#10b981' : '#ccc',
      color: 'white',
      border: 'none',
      borderRadius: 8,
      cursor: user ? 'pointer' : 'not-allowed',
      fontWeight: 'bold',
      width: '100%',
      marginTop: 10
    },
    cartBox: {
      background: 'white',
      padding: 25,
      borderRadius: 15,
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 20
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* TOP HEADING */}
        <h1 style={styles.title}>Welcome to My Restaurant App 🍽️</h1>
        
        {/* Login / Header */}
        {!user ? (
          <div style={styles.loginBox}>
            <h2 style={{ color: '#667eea', marginBottom: 20 }}>👋 Login karo</h2>
            <input 
              type="text" 
              placeholder="Apna naam likho"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              style={styles.input}
            />
            <button onClick={handleLogin} style={styles.button}>
              Login
            </button>
          </div>
        ) : (
          <div style={styles.header}>
            <h2 style={{ color: '#667eea', margin: 0 }}>Welcome, {user.name}! 😊</h2>
            <button onClick={logout} style={{ ...styles.button, background: '#ef4444' }}>
              Logout
            </button>
          </div>
        )}

        {/* Menu + Cart Grid */}
        <div style={styles.main}>
          
          {/* Menu Items */}
          <div>
            <h2 style={{ color: 'white', marginBottom: 20 }}>📋 Menu</h2>
            {menuItems.map((item) => (
              <div key={item.id} style={styles.card}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: 22 }}>{item.name}</h3>
                    <p style={{ margin: 0, fontSize: 18, color: '#667eea', fontWeight: 'bold' }}>
                      Rs {item.price}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => addToCart(item)} 
                  disabled={!user}
                  style={styles.addBtn}
                >
                  {user ? 'Add to Cart +' : 'Login kar k add karo'}
                </button>
              </div>
            ))}
          </div>

          {/* Cart */}
          <div style={styles.cartBox}>
            <h2 style={{ color: '#667eea', marginTop: 0 }}>🛒 Cart</h2>
            {cart.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', padding: 20 }}>Cart khali hai</p>
            ) : (
              <>
                {cart.map((item, i) => (
                  <div key={i} style={{ 
                    padding: '10px 0', 
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}>
                    <span>{item.name}</span>
                    <span style={{ fontWeight: 'bold' }}>Rs {item.price}</span>
                  </div>
                ))}
                <div style={{ 
                  marginTop: 15, 
                  paddingTop: 15, 
                  borderTop: '2px solid #667eea',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: '#667eea'
                }}>
                  <span>Total:</span>
                  <span>Rs {cartTotal}</span>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
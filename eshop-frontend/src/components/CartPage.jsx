function CartPage({ cart, onUpdateQuantity, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>
        <h2>🛒 Vaša korpa</h2>
        <p style={{ color: '#888', fontSize: '18px', marginTop: '40px' }}>
          Korpa je prazna
        </p>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>🛒 Vaša korpa</h2>
      <p style={{ color: '#888' }}>{cart.length} stavki</p>

      {cart.map(item => (
        <div key={item.id} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px',
          marginBottom: '12px',
          border: '1px solid #e0e0e0',
          borderRadius: '10px',
          backgroundColor: '#fff'
        }}>
          <div>
            <h3 style={{ margin: '0 0 4px 0' }}>{item.name}</h3>
            <p style={{ margin: 0, color: '#888', fontSize: '14px' }}>
              {item.price.toFixed(2)} € po komadu
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              style={{
                width: '32px', height: '32px', borderRadius: '50%',
                border: '1px solid #ccc', backgroundColor: '#f5f5f5',
                cursor: 'pointer', fontSize: '16px'
              }}
            >−</button>

            <span style={{ fontWeight: 'bold', fontSize: '18px', minWidth: '24px', textAlign: 'center' }}>
              {item.quantity}
            </span>

            <button
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              style={{
                width: '32px', height: '32px', borderRadius: '50%',
                border: '1px solid #ccc', backgroundColor: '#f5f5f5',
                cursor: 'pointer', fontSize: '16px'
              }}
            >+</button>

            <span style={{ fontWeight: 'bold', fontSize: '18px', minWidth: '80px', textAlign: 'right' }}>
              {(item.price * item.quantity).toFixed(2)} €
            </span>

            <button
              onClick={() => onRemove(item.id)}
              style={{
                backgroundColor: '#ff4444', color: 'white',
                border: 'none', padding: '6px 12px', borderRadius: '6px',
                cursor: 'pointer', fontSize: '12px'
              }}
            >Ukloni</button>
          </div>
        </div>
      ))}

      <div style={{
        marginTop: '24px', padding: '20px',
        backgroundColor: '#f8f8f8', borderRadius: '10px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>Ukupno:</span>
        <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#2a9d8f' }}>
          {total.toFixed(2)} €
        </span>
      </div>

      <button style={{
        marginTop: '16px', width: '100%', padding: '14px',
        backgroundColor: '#2a9d8f', color: 'white', border: 'none',
        borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer'
      }}>
        Nastavi na plaćanje
      </button>
    </div>
  )
}

export default CartPage
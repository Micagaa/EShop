function ProductCard({ product, onAddToCart }) {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      padding: '20px',
      backgroundColor: '#fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      <div>
        <span style={{
          backgroundColor: '#e8f5f3',
          color: '#2a9d8f',
          padding: '4px 10px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {product.category}
        </span>
        <h3 style={{ margin: '12px 0 8px 0' }}>{product.name}</h3>
        <p style={{ color: '#888', fontSize: '14px', margin: '0 0 16px 0' }}>
          {product.description}
        </p>
      </div>
      <div>
        <p style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#2a9d8f',
          margin: '0 0 12px 0'
        }}>
          {product.price.toFixed(2)} €
        </p>
        <button
          onClick={() => onAddToCart(product)}
          style={{
            backgroundColor: '#2a9d8f',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px',
            width: '100%'
          }}
        >
          Dodaj u korpu
        </button>
      </div>
    </div>
  )
}

export default ProductCard
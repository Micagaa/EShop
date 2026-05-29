import { useState, useEffect, useCallback } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProductsPage from './components/ProductsPage'
import CartPage from './components/CartPage'
import AdminPage from './components/AdminPage'
import AdminOrdersPage from './components/AdminOrdersPage'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import CheckoutPage from './components/CheckoutPage'
import OrderDetailPage from './components/OrderDetailPage'
import OrdersPage from './components/OrdersPage'
import ProfilePage from './components/ProfilePage'
import NotFoundPage from './components/NotFoundPage'
import ProtectedRoute from './components/ProtectedRoute'
import LoadingSkeleton from './components/LoadingSkeleton'
import Toast from './components/Toast'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark')

  const loadProducts = useCallback(() => {
    fetch('http://localhost:5291/api/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  function addToCart(product) {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id)
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
    setToast('Proizvod dodat u korpu ✓')
    setCartOpen(true)
  }

  function updateQuantity(id, newQuantity) {
    if (newQuantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== id))
      return
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  function removeFromCart(id) {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (loading) return <LoadingSkeleton />

  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar
            cartCount={totalItems}
            onOpenCart={() => setCartOpen(true)}
            darkMode={darkMode}
            onToggleDarkMode={() => setDarkMode(v => !v)}
          />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<ProductsPage products={products} onAddToCart={addToCart} />} />
              <Route path="/cart" element={<CartPage cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/checkout" element={
                <ProtectedRoute>
                  <CheckoutPage cart={cart} onOrderComplete={clearCart} />
                </ProtectedRoute>
              } />
              <Route path="/orders" element={
                <ProtectedRoute>
                  <OrdersPage />
                </ProtectedRoute>
              } />
              <Route path="/orders/:id" element={
                <ProtectedRoute>
                  <OrderDetailPage />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminPage onProductsChange={loadProducts} />
                </ProtectedRoute>
              } />
              <Route path="/admin/orders" element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminOrdersPage />
                </ProtectedRoute>
              } />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <Footer />
          </main>

          <CartDrawer
            open={cartOpen}
            onClose={() => setCartOpen(false)}
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
          />
          <Toast message={toast} onClose={() => setToast('')} />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
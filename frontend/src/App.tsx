import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Splash from './pages/Splash'
import Shell from './components/layout/Shell'
import Home from './pages/Home'
import Trench from './pages/Trench'
import Founder from './pages/Founder'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Engine from './pages/Engine'
import GetIn from './pages/GetIn'
import Believe from './pages/Believe'
import About from './pages/About'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  if (showSplash) return <Splash />

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Home />} />
          <Route path="/trench" element={<Trench />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/engine" element={<Engine />} />
          <Route path="/get-in" element={<GetIn />} />
          <Route path="/believe" element={<Believe />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './Navigation'
import Home from './Home'
import SharedView from './SharedView'

export default function App() {
  return (
    <BrowserRouter>
      {/* Grain film overlay for texture */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navigation />

      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/shared"  element={<SharedView />} />
        <Route path="*"        element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

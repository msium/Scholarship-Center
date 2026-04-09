import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Scholarships from './pages/Scholarships'
import Login from './pages/Login'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/scholarships" element={<Scholarships />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  )
}

export default App

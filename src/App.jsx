import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Nav from './components/nav/Nav'
import Index from './components/pages/Index'
import Footer from './components/Footer/Footer'
import About from './components/pages/About'
import Services from './components/pages/Services'
import Rooms from './components/pages/Rooms'
import RoomsDtails from './components/pages/RoomsDtails'
import Checkout from './components/pages/Checkout'
import Blogs from './components/pages/Blogs'
import Contact from './components/pages/Contact'

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='/about' element={<About />} />
        <Route path='/services' element={<Services />} />
        <Route path='/rooms' element={<Rooms />} />
        <Route path='/rooms/:id' element={<RoomsDtails />} />
        <Route path='/checkout/:id' element={<Checkout />} />
        <Route path='/blogs' element={<Blogs />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App

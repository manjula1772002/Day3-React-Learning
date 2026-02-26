import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Header from './components/Header.jsx'
import Footer  from './components/Footer.jsx'
import SectionCart from './components/cart/SectionCart.jsx'


function App() {
  

  return (
    <>
    <Header/>
    <SectionCart/>
     <Footer className="fixed bottom-0"/>

    </>
  )
}

export default App

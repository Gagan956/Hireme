"use client"
import React, { useState } from 'react'
import Navbar from './Navbar'
import MobileNavbarPage from './MobilePage'

export default function ResponsiveNavbar() {
    const [showNavBar, setShowNavBar] = useState(false); 

    const openNavBarhandler = () =>setShowNavBar(true);
    const closeNavBarhandler = () =>setShowNavBar(false);
  return (
    <div>
      <Navbar  openNavBar={openNavBarhandler}/>
      <MobileNavbarPage showNavBar={showNavBar} closeNavBar={closeNavBarhandler} />
    </div>
  )
}

import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return (
    <header className="w-[100vw] h-[70px] text-white flex justify-between items-center bg-gray-900">
      <Logo/>
      <Menu/>
    </header>
  )
}

export default NavbarContainer

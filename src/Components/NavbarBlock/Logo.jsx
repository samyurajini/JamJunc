import React from 'react'
import logo from "../../Assets/MusicLogo.png"
const Logo = () => {
  return (
    <aside className="basis-[10%] ">
      <figure className="w-full h-full flex justify-center items-center">
        <img src={logo} alt="BattleLogo" className="w-[140px] h-[70px] pr-0" />
      </figure>
    </aside>
  )
}

export default Logo

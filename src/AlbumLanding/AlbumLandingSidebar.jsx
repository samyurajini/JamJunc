import React from 'react'
import { NavLink } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";
import { BiSolidAlbum } from "react-icons/bi";

const AlbumLandingSidebar = () => {
    return (
        <aside className='basis-[18%] bg-gray-800 min-h-[calc(100vh-70px)]'>
            <nav className='w-full px-5 py-3'>
                <ul className='w-full flex flex-col'>
                    <li className='py-2 mb-3 px-6 bg-amber-500 rounded flex items-center gap-3'>
                        <span className='text-xl'><GiHamburgerMenu /></span>
                        <span className='text-lg tracking-wider'>Explore</span>
                    </li>
                    <li>
                        <NavLink to={"/"} end className={({ isActive }) => `${isActive ? "bg-amber-500 hover:bg-amber-600" : ""}px-6 py-3 hover:bg-amber-500 cursor-pointer flex items-center rounded gap-2 `}>
                            <BiSolidAlbum className='text-xl ml-4'/>
                            <span className='text-lg hover:bg-amber-500'>Popular Albums</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}

export default AlbumLandingSidebar

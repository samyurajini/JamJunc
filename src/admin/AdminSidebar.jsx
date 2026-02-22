import React from 'react'
import { NavLink } from 'react-router-dom'
import { RiFileMusicFill } from "react-icons/ri";
const AdminSidebar = () => {
  return (
    <aside className='basis-[18%] min-h-[calc(100vh-70px)] bg-gray-800'>
      <nav className='w-full'>
        <ul className='w-full p-6'>
            <li>
                <NavLink to={"create-album"} className={({isActive})=>`px-4 py-2 flex items-center gap-2 hover:bg-amber-500 rounded-md cursor-pointer ${isActive?"bg-amber-600":""}`}>
                    <span className='text-lg'>
                        <RiFileMusicFill/>
                    </span>
                    <span className='font-semibold'>
                        Create Album
                    </span>
                </NavLink>
            </li>
        </ul>
      </nav>
    </aside>
  )
}

export default AdminSidebar

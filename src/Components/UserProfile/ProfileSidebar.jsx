import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountCircle } from "react-icons/md";
import { FaUserPlus } from "react-icons/fa";
import { MdAddPhotoAlternate } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdDelete } from "react-icons/md";
const ProfileSidebar = () => {
    return (
        <aside className='basis-[18%] bg-gray-800 h-[calc(100vh-70px)]'>
            <nav className='w-full'>
                <ul className='text-white w-full flex p-5 flex-col'>
                    <li>
                    <NavLink to={"/user/profile"} className={({isActive})=>`${isActive?"bg-amber-400 hover:bg-amber-500":""} flex items-center gap-2 py-2 px-4 rounded-md  cursor-pointer mb-4 font-semibold hover:bg-amber-500`} end>
                            <span className='text-xl'><MdAccountCircle/></span>
                            <span>My Account</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/user/profile/add-profile"} className={({isActive})=>`${isActive?"bg-amber-400 hover:bg-amber-500":""} flex items-center gap-2 py-2 px-4 rounded-md  cursor-pointer mb-4 font-semibold  hover:bg-amber-500`}>
                            <span className='text-xl'><FaUserPlus/></span>
                            <span>Add Profile</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/user/profile/upload-profile-photo"} className={({isActive})=>`${isActive?"bg-amber-400 hover:bg-amber-500":""} flex items-center gap-2 py-2 px-4 rounded-md  cursor-pointer mb-4 font-semibold  hover:bg-amber-500`}>
                            <span className='text-xl'><MdAddPhotoAlternate/></span>
                            <span>Upload Profile Photo</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/user/profile/change-password"} className={({isActive})=>`${isActive?"bg-amber-400 hover:bg-amber-500":""} flex items-center gap-2 py-2 px-4 rounded-md  cursor-pointer mb-4 font-semibold  hover:bg-amber-500`}>
                            <span className='text-xl'><RiLockPasswordFill/></span>
                            <span>Change Password</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={"/user/profile/delete-account"} className={({isActive})=>`${isActive?"bg-amber-400 hover:bg-amber-500":""} flex items-center gap-2 py-2 px-4 rounded-md  cursor-pointer mb-4 font-semibold  hover:bg-amber-500`}>
                            <span className='text-xl'><MdDelete/></span>
                            <span>Delete Account</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    )
}

export default ProfileSidebar

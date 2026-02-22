import React from 'react'
import { Outlet } from 'react-router-dom'

const AdminContent = () => {
  return (
    <aside className='basis-[80%]'>
      <Outlet/>
    </aside>
  )
}

export default AdminContent

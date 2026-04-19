import React from 'react'
import Header from "./header"
import Sidebar from './sidebar'
const layout = ({children}) => {
  return (
    <div className='min-h-screen'>
        <Sidebar />
        <div className=' md:ml-64 min-h-screen'>
            {/* <Header /> */}
            <main className=''>
            {children}
        </main>
        </div>
        
    </div>
  )
}

export default layout

import React from 'react'
import { Link } from 'react-router-dom'

const Logo = () => {
  return (
    <div>
      <Link className='text-2xl font-bold' to="/">World Atlas</Link>
    </div>
  )
}

export default Logo

import Link from 'next/link'
import React from 'react'

const Navbar: React.FC = () => {
  return (
    <nav className='flex flex-col md:flex-row items-center justify-between gap-4'>
      <Link href="/">Dashboard</Link>
      <Link href="/">Insights</Link>
      <Link href="/">Supply</Link>
      <Link href="/">Settings</Link>
    </nav>
  )
}
export default Navbar

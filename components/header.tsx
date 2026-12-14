import React from 'react'
import { ModeToggle } from './mode-toggle'

const Header = () => {
  return (
    <div className='flex h-12 w-full flex-row items-center justify-end border-b border-border bg-sidebar px-4 py-2'>
      <ModeToggle />
    </div>
  )
}

export default Header

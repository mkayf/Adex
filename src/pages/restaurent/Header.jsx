import React from 'react'
import { BiLocationPlus } from 'react-icons/bi'
import { CgAlignLeft } from 'react-icons/cg'
import { MdDateRange } from 'react-icons/md'
import { RiMvAiLine } from 'react-icons/ri'

function Header() {
    return (

        <header className='flex items-center justify-around gap-1 border-b border-gray-300 py-4 fixed top-0 left-0 w-full'>
            <p className='flex items-center justify-center gap-1'><BiLocationPlus /> Restaurant St, Delicious City, London 9578, UK</p>
            <p className='flex items-center justify-center gap-1'><MdDateRange /> Daily : 8.00 am to 10.00 pm</p>
            <p className='flex items-center justify-center gap-1'><CgAlignLeft /> +1 123 456 7890</p>
            <p className='flex items-center justify-center gap-1'><RiMvAiLine />booking@restaurant.com</p>
        </header>

    )
}

export default Header

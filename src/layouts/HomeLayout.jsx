import React from 'react'
import { Outlet, useSearchParams } from 'react-router-dom'
import Header from '../components/Header'

function HomeLayout() {
    const [searchParam, setSearchParams] = useSearchParams()
    const page = searchParam.get('page')
    const limit = searchParam.get('limit')
    console.log('page ===>', page)
    console.log('limit ===>', limit)
    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}

export default HomeLayout

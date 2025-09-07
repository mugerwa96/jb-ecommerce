import Banner from '@/components/frontend/Banner'
import Footer from '@/components/frontend/Footer'
import Header from '@/components/frontend/Header'
import React, { ReactNode } from 'react'

const FrontLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div>
            <Header />
            <div className="min-h-screen">
            {children}
            </div>
            <Footer />
        </div>
    )
}

export default FrontLayout

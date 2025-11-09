'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useUser, UserButton } from '@clerk/nextjs'

function Header() {
    const { user, isSignedIn } = useUser();
    return (
        <div className='p-5 flex justify-between items-center border shadow-sm'>
            <div className="flex flex-row items-center">
                <img src={"image 2.png"} alt="logo" width={40} height={25} />
                <span className='text-blue-800 font-bold text-xl'>FinanSmart</span>
            </div>
            {isSignedIn ? (
                <UserButton />
            ) : (
                <div className='flex gap-3 items-centter'>

                    <Link href='/dashboard'>
                        <Button variant="outline" className="rounded-full">dashboard</Button>
                    </Link>
                    <Link href='/dashboard'>
                        <Button className='rounded-full'>Get started</Button>
                    </Link>

                </div>
            )}
        </div>
    )
}

export default Header;
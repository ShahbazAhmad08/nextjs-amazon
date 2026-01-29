'use client'
import React from 'react'
import useCartSidebar from '@/hooks/use-cart-sidebar'
import CartSidebar from './cart-sidebar'
import { Toaster } from '@/components/ui/toaster'
// import { ThemeProvider } from './theme-provider'
// import { Toaster } from '../ui/toaster'
// import AppInitializer from './app-initializer'
// import { ClientSetting } from '@/types'

export default function ClientProviders({
  // setting,
  children,
}: {
  // setting: ClientSetting
  children: React.ReactNode
}) {
  const visible = useCartSidebar()
 console.log(visible);
 
  return (
    <>
    {/* // <AppInitializer setting={setting}>
    //   <ThemeProvider
    //     attribute='class'
    //     defaultTheme={setting.common.defaultTheme.toLocaleLowerCase()}
    //   > */}
        {visible ? (
          <div className='flex min-h-screen'>
            <div className='flex-1 overflow-hidden'> jjj {children}</div>
            <CartSidebar />
          </div>
        ) : (
          <div> jjjjjjjjj {children}</div>
        )}
        <Toaster />
      {/* </ThemeProvider>
    </AppInitializer> */}
    </>
  )
}
import { ThemeProvider } from 'next-themes'
import React from 'react'

export default function Provider({children}: {children: React.ReactNode}) {

  return (
    <div>
    <ThemeProvider attribute="class" enableSystem={true} defaultTheme='system'> 
        {children}
    </ThemeProvider>
    </div>
  )
}
 
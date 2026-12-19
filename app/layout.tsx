import localFont from 'next/font/local'
import Header from '@/components/Header'
import './style.css'
const font=localFont({src:'../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',display:'swap',weight:'200 800'})
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body className={font.className}><a href="#main" className="skip">Skip to content</a><Header/><main id="main">{children}</main></body></html>}

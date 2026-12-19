'use client'
import {LazyMotion,domAnimation,m,useReducedMotion} from 'framer-motion'
export default function Template({children}:{children:React.ReactNode}){const reduce=useReducedMotion();return <LazyMotion features={domAnimation}><m.div initial={false} animate={{y:0}} transition={{duration:reduce?0:.25}}>{children}</m.div></LazyMotion>}

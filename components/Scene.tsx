'use client'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Float} from '@react-three/drei/core/Float'
import {useMemo,useRef} from 'react'
import {sculpture} from './sculpture'
import type {Group} from 'three'
function Art(){
const model=useMemo(()=>sculpture,[])
const ref=useRef<Group>(null)
useFrame(({pointer,gl})=>{
if(gl.info.render.calls>0)gl.domElement.closest('.visual')?.classList.add('ready')
const r=ref.current!.rotation
r.x+=(-pointer.y*.22-r.x)*.06
r.y+=(pointer.x*.32-r.y)*.06
})
return <Float speed={1.6} rotationIntensity={.35} floatIntensity={.35}><group ref={ref}><primitive object={model}/></group></Float>}
export default function Scene({active}:{active:boolean}){
return <Canvas orthographic camera={{position:[0,0,1000],far:3000}} resize={{debounce:0}} dpr={[1,1.5]} frameloop={active?'always':'never'}><Scale/></Canvas>}
function Scale(){const size=useThree(s=>s.size.width);return <group scale={size/8}><Art/></group>}



import React, { useState, useEffect } from 'react'
import { useTransition, animated, useSpringRef } from '@react-spring/web'
import './styles/module.css'

export default function App() {
  const [index, setIndex] = useState(0)
  const [pages, setPages] = useState([])

  const transRef = useSpringRef()

  const transitions = useTransition(index, {
    ref: transRef,
    keys: null,
    from: { opacity: 0, transform: 'translate3d(20%,0,0)' },
    enter: { opacity: 1, transform: 'translate3d(0%,0,0)' },
    leave: { opacity: 0, transform: 'translate3d(-20%,0,0)' },
    config: { tension: 170, friction: 26 }
  })
useEffect(() => {
    const IP = async () => {
      try {
        const res = await fetch('http://localhost:5000/obtener')
        const data = await res.json()
        const imgs = data.map(item => (style) => (
          <animated.div style={style}>
            <img src={item.endpoint} alt={item.Nombre} className='img' />
          </animated.div>
        ))
        setPages(imgs)
      } catch (error) {
        console.error("Error al obtener las imágenes:", error)
      }
    }
    IP()
  }, [])
useEffect(() => {
    transRef.start()
  }, [index, transRef])

  useEffect(() => {
    if (pages.length === 0) return
    const intervalo = setInterval(() => {
      setIndex(prev => (prev + 1) % pages.length)
    }, 3000)
    return () => clearInterval(intervalo)
  }, [pages.length])
return (
    <div className='imagenes'>
      {transitions((style, i) => {
        const Page = pages[i]
        return Page ? <Page key={i} style={style} /> : null
      })}
    </div>
  )
}
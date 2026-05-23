import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const links = [
  { to:'/', label:'الرئيسية' },
  { to:'/about', label:'من نحن' },
  { to:'/services', label:'الخدمات' },
  { to:'/portfolio', label:'الأعمال' },
  { to:'/pricing', label:'الأسعار' },
  { to:'/contact', label:'تواصل' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setOpen(false), [loc])

  return (
    <>
      <nav className={`main-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="section-wrap w-full flex items-center justify-between" style={{ maxWidth:1200 }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 no-underline" style={{ textDecoration:'none' }}>
            <div style={{
              width:38, height:38, borderRadius:10,
              background:'linear-gradient(135deg,#9333ea,#ec4899,#f97316)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:'Space Mono,monospace', fontWeight:700, fontSize:16, color:'#fff',
              flexShrink:0,
            }}>C</div>
            <div>
              <div style={{ fontSize:16, fontWeight:800, color:'#fff', lineHeight:1.1, fontFamily:'Cairo,sans-serif' }}>Coding Corner</div>
              <div style={{ fontSize:9, fontFamily:'Space Mono,monospace', color:'#7c6f9e', letterSpacing:2 }}>SOFTWARE STUDIO</div>
            </div>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1 list-none" style={{ margin:0, padding:0 }}>
            {links.map(l => {
              const active = loc.pathname === l.to
              return (
                <li key={l.to}>
                  <Link to={l.to} style={{
                    color: active ? '#fff' : '#7c6f9e',
                    textDecoration:'none', fontWeight:600, fontSize:14,
                    padding:'6px 14px', borderRadius:10,
                    background: active ? 'rgba(147,51,234,0.12)' : 'transparent',
                    display:'inline-block', transition:'all 0.2s',
                    fontFamily:'Cairo,sans-serif',
                  }}
                    onMouseOver={e => { if(!active) { e.currentTarget.style.color='#fff'; e.currentTarget.style.background='rgba(255,255,255,0.05)' }}}
                    onMouseOut={e => { if(!active) { e.currentTarget.style.color='#7c6f9e'; e.currentTarget.style.background='transparent' }}}
                  >{l.label}</Link>
                </li>
              )
            })}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/contact" className="btn-grad" style={{ padding:'10px 22px', fontSize:13, borderRadius:11 }}>
              <span>ابدأ مشروعك</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>

          {/* Hamburger */}
          <button className="lg:hidden" onClick={() => setOpen(o => !o)}
            style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:10, padding:8, color:'#e8e0f5', cursor:'pointer' }}>
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} style={{
            display:'block', padding:'12px 8px',
            color: loc.pathname === l.to ? '#9333ea' : '#e8e0f5',
            textDecoration:'none', fontWeight:600, fontSize:15,
            borderBottom:'1px solid rgba(255,255,255,0.05)', fontFamily:'Cairo,sans-serif',
          }}>{l.label}</Link>
        ))}
        <Link to="/contact" className="btn-grad" style={{ display:'block', textAlign:'center', marginTop:16, padding:'12px' }}>
          <span>ابدأ مشروعك الآن</span>
        </Link>
      </div>
    </>
  )
}

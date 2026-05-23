import React from 'react'
import { Link } from 'react-router-dom'

const WA = 'https://wa.me/201286552467?text=' + encodeURIComponent('مرحباً، أريد الاستفسار عن خدمات Coding Corner')

export default function Footer() {
  return (
    <footer style={{ background:'rgba(10,6,18,0.98)', borderTop:'1px solid rgba(255,255,255,0.06)', padding:'60px 24px 28px', position:'relative', zIndex:10 }}>
      <div className="section-wrap" style={{ maxWidth:1200 }}>
        <div style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr', gap:40, marginBottom:48 }}>
          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
              <div style={{ width:40,height:40,borderRadius:11,background:'linear-gradient(135deg,#9333ea,#ec4899,#f97316)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'Space Mono,monospace',fontWeight:700,fontSize:17,color:'#fff' }}>C</div>
              <div>
                <div style={{ fontSize:16,fontWeight:800,color:'#fff',fontFamily:'Cairo,sans-serif' }}>Coding Corner</div>
                <div style={{ fontSize:9,fontFamily:'Space Mono,monospace',color:'#7c6f9e',letterSpacing:2 }}>SOFTWARE STUDIO</div>
              </div>
            </div>
            <p style={{ fontSize:14,color:'#7c6f9e',lineHeight:1.8,maxWidth:260,fontFamily:'Cairo,sans-serif' }}>
              استوديو برمجيات هندسي متكامل نبني فيه أنظمة سحابية وتطبيقات ويب وهاتف بمعايير عالمية.
            </p>
            <div style={{ display:'flex',gap:10,marginTop:20 }}>
              {[
                { href:'https://www.facebook.com/profile.php?id=100089884247544', icon:'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                { href:WA, icon:'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z' },
              ].map((s,i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{ width:34,height:34,borderRadius:8,background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.08)',display:'flex',alignItems:'center',justifyContent:'center',color:'#7c6f9e',transition:'all 0.2s' }}
                  onMouseOver={e => { e.currentTarget.style.background='rgba(147,51,234,0.15)'; e.currentTarget.style.color='#9333ea' }}
                  onMouseOut={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='#7c6f9e' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d={s.icon}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title:'الموقع', items:[{to:'/', l:'الرئيسية'},{to:'/about',l:'من نحن'},{to:'/services',l:'الخدمات'},{to:'/portfolio',l:'الأعمال'}] },
            { title:'الخدمات', items:[{to:'/services',l:'تطوير الويب'},{to:'/services',l:'تطبيقات الهاتف'},{to:'/services',l:'تصميم UI/UX'},{to:'/services',l:'أنظمة LMS'}] },
            { title:'تواصل', items:[{href:'mailto:codingcorner6@gmail.com',l:'codingcorner6@gmail.com'},{href:`tel:+201286552467`,l:'01286552467'},{href:`tel:+201002337574`,l:'01002337574'},{to:'/pricing',l:'عرض الأسعار'}] },
          ].map((col,i) => (
            <div key={i}>
              <h4 style={{ fontSize:13,fontWeight:800,color:'#fff',marginBottom:14,fontFamily:'Cairo,sans-serif',letterSpacing:0.5 }}>{col.title}</h4>
              <ul style={{ listStyle:'none',display:'flex',flexDirection:'column',gap:9 }}>
                {col.items.map((item,j) => (
                  <li key={j}>
                    {item.to ? (
                      <Link to={item.to} style={{ fontSize:13,color:'#7c6f9e',textDecoration:'none',fontFamily:'Cairo,sans-serif',transition:'color 0.2s' }}
                        onMouseOver={e => e.currentTarget.style.color='#9333ea'}
                        onMouseOut={e => e.currentTarget.style.color='#7c6f9e'}>{item.l}</Link>
                    ) : (
                      <a href={item.href} style={{ fontSize:13,color:'#7c6f9e',textDecoration:'none',fontFamily:'Cairo,sans-serif',transition:'color 0.2s',wordBreak:'break-all' }}
                        onMouseOver={e => e.currentTarget.style.color='#9333ea'}
                        onMouseOut={e => e.currentTarget.style.color='#7c6f9e'}>{item.l}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)',paddingTop:24,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12 }}>
          <p style={{ fontSize:12,color:'#4a4060',fontFamily:'Space Mono,monospace' }}>© 2026 Coding Corner. Engineered with precision.</p>
          <div style={{ display:'flex',gap:6 }}>
            {['#9333ea','#ec4899','#f97316','#06b6d4'].map((c,i) => (
              <div key={i} style={{ width:6,height:6,borderRadius:'50%',background:c }} />
            ))}
          </div>
        </div>
      </div>

      {/* Responsive footer */}
      <style>{`@media(max-width:768px){ footer .section-wrap > div:first-child { grid-template-columns:1fr !important; } }`}</style>
    </footer>
  )
}

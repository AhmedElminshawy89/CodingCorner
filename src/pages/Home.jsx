import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Code2, Smartphone, Palette, Zap, Shield, TrendingUp, Star, ChevronDown } from 'lucide-react'

const WA = 'https://wa.me/201286552467?text=' + encodeURIComponent('مرحباً، أريد احجز استشارة مجانية')

/* ── Typewriter ── */
function Typewriter({ phrases }) {
  const [text, setText] = useState('')
  const [phIdx, setPhIdx] = useState(0)
  const [del, setDel] = useState(false)
  useEffect(() => {
    const phrase = phrases[phIdx]
    const delay = del ? 30 : 65
    const t = setTimeout(() => {
      if (!del) {
        setText(phrase.slice(0, text.length + 1))
        if (text.length + 1 === phrase.length) setTimeout(() => setDel(true), 2000)
      } else {
        setText(phrase.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDel(false); setPhIdx(i => (i + 1) % phrases.length) }
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, del, phIdx, phrases])
  return <span>{text}<span style={{ opacity: Math.floor(Date.now() / 500) % 2 ? 1 : 0 }}>|</span></span>
}

/* ── Counter ── */
function Counter({ to, suffix = '' }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0
        const step = to / 60
        const t = setInterval(() => {
          start += step
          if (start >= to) { setVal(to); clearInterval(t) }
          else setVal(Math.floor(start))
        }, 20)
        obs.disconnect()
      }
    })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [to])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ── Fade in on scroll ── */
function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} style={{
      opacity: vis ? 1 : 0,
      transform: vis ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
      ...style
    }}>{children}</div>
  )
}

export default function Home() {
  return (
    <div style={{ paddingTop: 68 }}>

      {/* ══ HERO ══ */}
      <section style={{ minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* grid bg */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(147,51,234,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(147,51,234,0.04) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
          mask: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
        }} />

        <div className="section-wrap w-full" style={{ maxWidth: 1200, position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', padding: '60px 0' }}>

            {/* Left content */}
            <div>
              <div style={{ opacity: 0, animation: 'fadeUp 0.7s 0.1s ease forwards' }}>
                <div className="tag">✦ Software Studio · Since 2022</div>
              </div>

              <h1 style={{
                fontSize: 'clamp(34px,4.5vw,62px)', fontWeight: 900, lineHeight: 1.15,
                color: '#fff', letterSpacing: -1, marginBottom: 20,
                opacity: 0, animation: 'fadeUp 0.7s 0.2s ease forwards',
              }}>
                نُهندس أفكارك<br />
                <span className="grad-text">
                  <Typewriter phrases={['إلى واقع استثنائي','بكود معماري نظيف','بأداء لا يُنافَس','بتصميم يُذهل']} />
                </span>
              </h1>

              <p style={{
                fontSize: 16, color: '#7c6f9e', maxWidth: 480, lineHeight: 1.85,
                marginBottom: 36, fontWeight: 400,
                opacity: 0, animation: 'fadeUp 0.7s 0.3s ease forwards',
              }}>
                في <strong style={{ color: '#e8e0f5' }}>Coding Corner</strong> نبني برمجيات تجمع الأداء الخارق مع التصميم الراقي. كل مشروع هو عمارة رقمية مصممة لتدوم وتتوسع.
              </p>

              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', opacity: 0, animation: 'fadeUp 0.7s 0.4s ease forwards' }}>
                <Link to="/contact" className="btn-grad">
                  <span>ابدأ مشروعك</span>
                  <ArrowLeft size={16} />
                </Link>
                <Link to="/portfolio" className="btn-outline">
                  <span>شاهد أعمالنا</span>
                </Link>
              </div>

              {/* Trusted by */}
              <div style={{ marginTop: 40, opacity: 0, animation: 'fadeUp 0.7s 0.5s ease forwards' }}>
                <p style={{ fontSize: 12, color: '#4a4060', fontFamily: 'Space Mono,monospace', letterSpacing: 1, marginBottom: 12 }}>TRUSTED BY CLIENTS ACROSS</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['E-Commerce','Education','Medical','Fashion','F&B','Real Estate'].map(t => (
                    <span key={t} style={{ fontSize: 11, color: '#7c6f9e', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', padding: '4px 10px', borderRadius: 20, fontFamily: 'Space Mono,monospace' }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — code card */}
            <div className="anim-float hidden lg:block" style={{ opacity: 0, animation: 'fadeIn 0.8s 0.5s ease forwards' }}>
              <div className="glass" style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.5), 0 0 80px rgba(147,51,234,0.1)' }}>
                {/* Window bar */}
                <div style={{ background: 'rgba(10,6,18,0.9)', padding: '13px 18px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ff5f56' }} />
                  <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#ffbd2e' }} />
                  <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#28c840' }} />
                  <div style={{ marginRight: 'auto', fontFamily: 'Space Mono,monospace', fontSize: 11, color: '#4a4060', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#28c840', display: 'inline-block', animation: 'waPulse 2s infinite' }} />
                    project.config.ts — LIVE
                  </div>
                </div>

                {/* Code */}
                <div style={{ padding: 22, fontFamily: 'Space Mono,monospace', fontSize: 12.5, lineHeight: 1.9, direction: 'ltr', textAlign: 'left', color: '#6272a4' }}>
                  <div><span style={{ color: '#ff79c6' }}>const</span> <span style={{ color: '#f8f8f2' }}>config</span> = {'{'}</div>
                  <div style={{ paddingRight: 20 }}>
                    <div><span style={{ color: '#6272a4' }}>  framework:</span>  <span style={{ color: '#50fa7b' }}>"Next.js 15 + Laravel"</span>,</div>
                    <div><span style={{ color: '#6272a4' }}>  styling:</span>    <span style={{ color: '#50fa7b' }}>"TailwindCSS"</span>,</div>
                    <div><span style={{ color: '#6272a4' }}>  deploy:</span>     <span style={{ color: '#50fa7b' }}>"Vercel + AWS"</span>,</div>
                    <div><span style={{ color: '#6272a4' }}>  security:</span>   <span style={{ color: '#50fa7b' }}>"A+ Rating"</span>,</div>
                    <div><span style={{ color: '#6272a4' }}>  performance:</span><span style={{ color: '#50fa7b' }}>"100/100"</span>,</div>
                  </div>
                  <div>{'}'}</div>
                  <div style={{ marginTop: 12 }}>
                    <span style={{ color: '#ff79c6' }}>export default async function</span> <span style={{ color: '#50fa7b' }}>deploy</span>() {'{'}<br />
                    <span style={{ paddingRight: 20 }}><span style={{ color: '#ff79c6' }}>  return await</span> <span style={{ color: '#f8f8f2' }}>CodingCorner</span>.<span style={{ color: '#8be9fd' }}>build</span>(config);</span><br />
                    {'}'}
                  </div>
                </div>

                {/* Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  {[{ v: '99ms', l: 'First Load' }, { v: '100', l: 'Perf Score' }, { v: 'A+', l: 'Security' }].map((m, i) => (
                    <div key={i} style={{ padding: '12px 0', textAlign: 'center', borderLeft: i ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 15, fontWeight: 700, color: '#50fa7b' }}>{m.v}</div>
                      <div style={{ fontSize: 10, color: '#4a4060', marginTop: 2, fontFamily: 'Space Mono,monospace' }}>{m.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, animation: 'float 2.5s infinite' }}>
          <span style={{ fontSize: 11, color: '#4a4060', fontFamily: 'Space Mono,monospace', letterSpacing: 2 }}>SCROLL</span>
          <ChevronDown size={16} color="#4a4060" />
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section style={{ padding: '70px 0', background: 'rgba(17,13,31,0.6)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="section-wrap" style={{ maxWidth: 1200 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
            {[
              { to: 50, suffix: '+', label: 'مشروع مُسلَّم', color: '#9333ea' },
              { to: 3, suffix: '+', label: 'سنوات خبرة', color: '#ec4899' },
              { to: 100, suffix: '%', label: 'كود مخصص', color: '#f97316' },
              { to: 24, suffix: '/7', label: 'دعم فني', color: '#06b6d4' },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ textAlign: 'center' }}>
                  <div className="stat-num" style={{ background: `linear-gradient(135deg,${s.color},${s.color}99)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    <Counter to={s.to} suffix={s.suffix} />
                  </div>
                  <div style={{ fontSize: 14, color: '#7c6f9e', marginTop: 6, fontWeight: 600 }}>{s.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICES PREVIEW ══ */}
      <section style={{ padding: '90px 0' }}>
        <div className="section-wrap" style={{ maxWidth: 1200 }}>
          <FadeIn>
            <div className="section-header" style={{ marginBottom: 54 }}>
              <div className="tag">SERVICES</div>
              <h2 style={{ fontSize: 'clamp(26px,3vw,42px)', fontWeight: 900, color: '#fff', letterSpacing: -0.5, marginBottom: 12 }}>ماذا نبني لك؟</h2>
              <p style={{ fontSize: 16, color: '#7c6f9e', maxWidth: 520 }}>نغطي كامل دورة تطوير المنتج — من الفكرة إلى الإطلاق والصيانة.</p>
              <div className="divider" />
            </div>
          </FadeIn>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20 }}>
            {[
              { icon: <Code2 size={24}/>, color: '#9333ea', title: 'تطوير الويب', desc: 'مواقع وأنظمة فائقة السرعة بـ Next.js وLaravel مع لوحات تحكم ذكية.', tags: ['Next.js 15','Laravel','React'] },
              { icon: <Smartphone size={24}/>, color: '#ec4899', title: 'تطبيقات الهاتف', desc: 'تطبيقات Cross-Platform لـ iOS وAndroid بتجربة مستخدم سلسة.', tags: ['Flutter','React Native','APIs'] },
              { icon: <Palette size={24}/>, color: '#f97316', title: 'تصميم UI/UX', desc: 'واجهات بصرية راقية تجمع الأناقة والسهولة لتحويل الزوار لعملاء.', tags: ['Figma','Prototyping','Design Systems'] },
              { icon: <Shield size={24}/>, color: '#06b6d4', title: 'أنظمة LMS', desc: 'منصات تعليمية متكاملة مع إدارة الطلاب والامتحانات والتقارير.', tags: ['LMS','E-Learning','Dashboard'] },
              { icon: <Zap size={24}/>, color: '#eab308', title: 'أنظمة POS وكاشير', desc: 'تطبيقات كاشير سريعة للمطاعم والشركات مبنية بـ Tauri وRust.', tags: ['Tauri','Rust','POS'] },
              { icon: <TrendingUp size={24}/>, color: '#8b5cf6', title: 'هوية بصرية', desc: 'تصميم لوجو وهوية بصرية وكيت سوشيال ميديا يعكس علامتك التجارية.', tags: ['Branding','Logo','Social'] },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="glass card-hover" style={{ borderRadius: 18, padding: 26, border: '1px solid rgba(255,255,255,0.06)', height: '100%' }}>
                  <div style={{ width: 50, height: 50, borderRadius: 13, background: `${s.color}18`, border: `1px solid ${s.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, marginBottom: 18, transition: 'all 0.3s' }}>{s.icon}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, color: '#7c6f9e', lineHeight: 1.75, marginBottom: 16 }}>{s.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {s.tags.map(t => <span key={t} className="tech-pill">{t}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div style={{ textAlign: 'center', marginTop: 44 }}>
              <Link to="/services" className="btn-outline"><span>استعرض جميع الخدمات</span><ArrowLeft size={15}/></Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══ PORTFOLIO PREVIEW ══ */}
      <section style={{ padding: '90px 0', background: 'rgba(17,13,31,0.5)' }}>
        <div className="section-wrap" style={{ maxWidth: 1200 }}>
          <FadeIn>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div className="tag">PORTFOLIO</div>
                <h2 style={{ fontSize: 'clamp(26px,3vw,42px)', fontWeight: 900, color: '#fff', letterSpacing: -0.5 }}>أحدث أعمالنا</h2>
                <div className="divider" />
              </div>
              <Link to="/portfolio" className="btn-outline" style={{ padding: '10px 20px', fontSize: 13 }}><span>عرض الكل</span><ArrowLeft size={14}/></Link>
            </div>
          </FadeIn>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {[
              { emoji: '🛒', grad: 'from-purple-900/30', cat: 'E-Commerce', title: 'بوابة تجارة إلكترونية', desc: 'متجر فائق السرعة مع لوحة تحكم ذكية' },
              { emoji: '🎓', grad: 'from-pink-900/30', cat: 'Education', title: 'منصة LMS تعليمية', desc: 'نظام متكامل للطلاب والمحاضرين' },
              { emoji: '🏥', grad: 'from-orange-900/30', cat: 'Medical', title: 'نظام إدارة عيادات', desc: 'حل سحابي للمواعيد والسجلات الطبية' },
            ].map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="glass port-card card-hover" style={{ borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer' }}>
                  <div className="port-card-img" style={{ background: `linear-gradient(135deg,rgba(147,51,234,0.15),rgba(10,6,18,0.8))`, position: 'relative' }}>
                    <span>{p.emoji}</span>
                    <div className="port-overlay">
                      <span style={{ background: '#fff', color: '#0a0612', padding: '8px 18px', borderRadius: 9, fontSize: 13, fontWeight: 700, fontFamily: 'Cairo,sans-serif' }}>عرض المشروع</span>
                    </div>
                  </div>
                  <div style={{ padding: 20 }}>
                    <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 10, color: '#06b6d4', fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>{p.cat}</div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{p.title}</h3>
                    <p style={{ fontSize: 13, color: '#7c6f9e' }}>{p.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section style={{ padding: '90px 0' }}>
        <div className="section-wrap" style={{ maxWidth: 1200 }}>
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: 54 }}>
              <div className="tag" style={{ margin: '0 auto 16px' }}>REVIEWS</div>
              <h2 style={{ fontSize: 'clamp(26px,3vw,42px)', fontWeight: 900, color: '#fff', letterSpacing: -0.5 }}>ماذا يقول عملاؤنا؟</h2>
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              { q: '"التعامل مع Coding Corner كان نقلة نوعية لمشروعنا. السرعة الخارقة للموقع واللوحة المرنة غيّرت كيف ندير أعمالنا يومياً. الكود نظيف جداً وسهل التحديث."', name: 'م. إسلام مكي', role: 'Cloud Architect' },
              { q: '"طلبنا واجهات ونظام مبيعات متكامل، والنتيجة فاقت توقعاتنا من حيث الأناقة والتفاصيل والالتزام بالوقت المتفق عليه."', name: 'إدارة M&R', role: 'شركة أزياء رياضية' },
            ].map((t, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="glass card-hover" style={{ borderRadius: 18, padding: 28, border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                    {[...Array(5)].map((_, j) => <Star key={j} size={14} color="#eab308" fill="#eab308" />)}
                  </div>
                  <blockquote style={{ fontSize: 14, color: '#b0a8c8', lineHeight: 1.85, fontStyle: 'italic', marginBottom: 20 }}>{t.q}</blockquote>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 18 }}>
                    <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg,#9333ea,#ec4899)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#fff' }}>{t.name.charAt(0)}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: '#7c6f9e', marginTop: 2 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <FadeIn>
            <div style={{
              background: 'linear-gradient(135deg,rgba(147,51,234,0.12),rgba(236,72,153,0.08),rgba(249,115,22,0.06))',
              border: '1px solid rgba(147,51,234,0.2)',
              borderRadius: 24, padding: '60px 48px', textAlign: 'center',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* Glow */}
              <div style={{ position: 'absolute', top: -60, left: '50%', transform: 'translateX(-50%)', width: 300, height: 300, background: 'rgba(147,51,234,0.15)', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />

              <h2 style={{ fontSize: 'clamp(24px,3.5vw,42px)', fontWeight: 900, color: '#fff', marginBottom: 16, letterSpacing: -0.5 }}>
                فكرتك تستحق كوداً<br />
                <span className="grad-text">بمستوى عالمي</span>
              </h2>
              <p style={{ fontSize: 16, color: '#7c6f9e', marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
                احجز استشارتك المجانية الآن واجعل مشروعك يتفوق على المنافسين.
              </p>
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-grad" style={{ fontSize: 16, padding: '15px 36px' }}>
                  <span>استشارة مجانية الآن</span>
                  <ArrowLeft size={18} />
                </a>
                <Link to="/portfolio" className="btn-outline" style={{ fontSize: 15 }}>
                  <span>شاهد أعمالنا</span>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}

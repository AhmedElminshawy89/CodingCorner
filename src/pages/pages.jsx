// ── ABOUT ──────────────────────────────────────────────────────
import React, { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle } from 'lucide-react'

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(28px)', transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`, ...style }}>
      {children}
    </div>
  )
}

export function About() {
  return (
    <div style={{ paddingTop: 68 }}>
      {/* Hero */}
      <section style={{ padding: '80px 0 60px', textAlign: 'center', position: 'relative' }}>
        <div className="section-wrap" style={{ maxWidth: 1200 }}>
          <div className="tag" style={{ margin: '0 auto 16px' }}>ABOUT US</div>
          <h1 style={{ fontSize: 'clamp(30px,4vw,54px)', fontWeight: 900, color: '#fff', letterSpacing: -1, marginBottom: 16 }}>
            نصنع المعايير الرقمية<br /><span className="grad-text">بدلاً من اتباعها</span>
          </h1>
          <p style={{ fontSize: 16, color: '#7c6f9e', maxWidth: 560, margin: '0 auto', lineHeight: 1.85 }}>
            انطلقنا برؤية واضحة: إنهاء عصر البرمجيات الجاهزة البطيئة وتقديم معمارية مخصصة تتفوق في الأداء والتصميم.
          </p>
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '60px 0 80px' }}>
        <div className="section-wrap" style={{ maxWidth: 1200 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <FadeIn>
              <div className="glass" style={{ borderRadius: 20, padding: 32, border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 11, color: '#9333ea', letterSpacing: 2, marginBottom: 12 }}>OUR STORY</div>
                <h2 style={{ fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 16, lineHeight: 1.3 }}>من كفر الشيخ إلى العالمية</h2>
                <p style={{ fontSize: 14, color: '#7c6f9e', lineHeight: 1.85, marginBottom: 20 }}>
                  بدأنا كفريق صغير من المطورين المتحمسين بهدف واحد: تقديم برمجيات تساوي ما تقدمه الشركات العالمية الكبرى ولكن بفهم عميق للسوق العربي.
                </p>
                <p style={{ fontSize: 14, color: '#7c6f9e', lineHeight: 1.85 }}>
                  اليوم، بعد أكثر من 50 مشروعاً ناجحاً في مجالات التجارة الإلكترونية والتعليم والصحة والتجزئة، أصبح Coding Corner علامة تجارية موثوقة في عالم التكنولوجيا.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 28 }}>
                  {[['50+','مشروع'],['3+','سنوات'],['100%','رضا']].map(([n,l],i) => (
                    <div key={i} style={{ textAlign: 'center', background: 'rgba(147,51,234,0.07)', border: '1px solid rgba(147,51,234,0.15)', borderRadius: 12, padding: 14 }}>
                      <div style={{ fontFamily: 'Space Mono,monospace', fontSize: 22, fontWeight: 700, color: '#9333ea' }}>{n}</div>
                      <div style={{ fontSize: 12, color: '#7c6f9e', marginTop: 4 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div>
                <div className="tag">OUR VALUES</div>
                <h2 style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 24, letterSpacing: -0.5 }}>قيمنا التقنية</h2>
                {[
                  { title:'سرعة خارقة', desc:'SSR + Static Generation يضمنان تحميل أقل من 100ms وسيو متقدم.', color:'#9333ea' },
                  { title:'كود نظيف', desc:'معمارية موديولر قابلة للتوسع والصيانة على المدى الطويل.', color:'#ec4899' },
                  { title:'أمان مدمج', desc:'تشفير شامل وحماية متقدمة ضد الثغرات من اليوم الأول.', color:'#f97316' },
                  { title:'شراكة حقيقية', desc:'لسنا مجرد مزوّد خدمة، نحن شريك استراتيجي يهتم بنجاحك.', color:'#06b6d4' },
                ].map((v,i) => (
                  <div key={i} style={{ display:'flex', gap:14, alignItems:'flex-start', padding:'14px 0', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
                    <CheckCircle size={20} color={v.color} style={{ flexShrink:0, marginTop:2 }} />
                    <div>
                      <h4 style={{ fontSize:15, fontWeight:700, color:'#fff', marginBottom:4 }}>{v.title}</h4>
                      <p style={{ fontSize:13, color:'#7c6f9e', lineHeight:1.7 }}>{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding:'60px 0 80px', background:'rgba(17,13,31,0.5)' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <FadeIn>
            <div style={{ textAlign:'center', marginBottom:48 }}>
              <div className="tag" style={{ margin:'0 auto 16px' }}>THE TEAM</div>
              <h2 style={{ fontSize:'clamp(26px,3vw,40px)', fontWeight:900, color:'#fff', letterSpacing:-0.5 }}>الفريق الهندسي</h2>
            </div>
          </FadeIn>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:20 }}>
            {[
              { name:'م. أحمد المنشاوي', role:'Full-Stack Lead', ph:'01286552467', grad:'#9333ea,#ec4899', init:'أ' },
              { name:'م. إسلام مكي', role:'Cloud Architect', ph:'01002337574', grad:'#ec4899,#f97316', init:'إ' },
              { name:'فريق التصميم', role:'UI/UX Specialists', grad:'#f97316,#06b6d4', init:'UI' },
              { name:'فريق الجودة', role:'QA & Testing', grad:'#06b6d4,#9333ea', init:'QA' },
            ].map((m,i) => (
              <FadeIn key={i} delay={i*0.1}>
                <div className="glass card-hover" style={{ borderRadius:18, padding:24, border:'1px solid rgba(255,255,255,0.07)', textAlign:'center' }}>
                  <div style={{ width:64, height:64, borderRadius:'50%', background:`linear-gradient(135deg,${m.grad})`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, fontWeight:800, color:'#fff', margin:'0 auto 14px' }}>{m.init}</div>
                  <h3 style={{ fontSize:15, fontWeight:700, color:'#fff', marginBottom:4 }}>{m.name}</h3>
                  <div style={{ fontSize:12, color:'#7c6f9e', marginBottom: m.ph ? 10 : 0 }}>{m.role}</div>
                  {m.ph && <a href={`tel:+2${m.ph}`} style={{ fontSize:12, color:'#9333ea', textDecoration:'none', fontFamily:'Space Mono,monospace' }}>{m.ph}</a>}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding:'80px 0' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <FadeIn>
            <div style={{ marginBottom:48 }}>
              <div className="tag">HOW WE WORK</div>
              <h2 style={{ fontSize:'clamp(26px,3vw,40px)', fontWeight:900, color:'#fff', letterSpacing:-0.5 }}>منهجية عملنا</h2>
              <div className="divider" />
            </div>
          </FadeIn>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
            {[
              ['01','الاستشارة وفهم الرؤية','جلسة مجانية لفهم هدفك بدقة وتحديد المتطلبات التقنية.'],
              ['02','التصميم والنمذجة','نصمم كل شاشة وتفاعل على Figma قبل كتابة أي كود.'],
              ['03','التطوير والبرمجة','كود نظيف مع رابط تجريبي حي يُحدَّث أولاً بأول.'],
              ['04','الاختبار ومراجعة الجودة','اختبارات شاملة للأداء والأمان على جميع الأجهزة.'],
              ['05','الإطلاق والتسليم','نطلق ونسلمك الكود المصدري كاملاً عبر GitHub خاص.'],
              ['06','الدعم الفني المستمر','دعم مستمر وصيانة دورية لضمان الاستمرارية.'],
            ].map(([num,title,desc],i) => (
              <FadeIn key={i} delay={i*0.07}>
                <div className="glass card-hover" style={{ borderRadius:16, padding:22, border:'1px solid rgba(255,255,255,0.06)', display:'flex', gap:16, alignItems:'flex-start' }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:'rgba(147,51,234,0.1)', border:'1px solid rgba(147,51,234,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Space Mono,monospace', fontWeight:700, fontSize:14, color:'#9333ea', flexShrink:0 }}>{num}</div>
                  <div>
                    <h3 style={{ fontSize:15, fontWeight:700, color:'#fff', marginBottom:6 }}>{title}</h3>
                    <p style={{ fontSize:13, color:'#7c6f9e', lineHeight:1.7 }}>{desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:'60px 24px 80px' }}>
        <div style={{ maxWidth:700, margin:'0 auto', textAlign:'center' }}>
          <h2 style={{ fontSize:'clamp(24px,3vw,38px)', fontWeight:900, color:'#fff', marginBottom:16 }}>هيا نبدأ معاً</h2>
          <p style={{ color:'#7c6f9e', marginBottom:28 }}>استشارة مجانية نتعرف فيها على فكرتك ونضع خارطة طريق مشروعك.</p>
          <Link to="/contact" className="btn-grad" style={{ display:'inline-flex' }}><span>تواصل معنا الآن</span><ArrowLeft size={16}/></Link>
        </div>
      </section>
    </div>
  )
}

// ── SERVICES ──────────────────────────────────────────────────────
import { Code2, Smartphone, Palette, Shield, Zap, TrendingUp, Globe, Database, Cloud } from 'lucide-react'

export function Services() {
  return (
    <div style={{ paddingTop:68 }}>
      <section style={{ padding:'80px 0 60px', textAlign:'center' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <div className="tag" style={{ margin:'0 auto 16px' }}>SERVICES</div>
          <h1 style={{ fontSize:'clamp(30px,4vw,54px)', fontWeight:900, color:'#fff', letterSpacing:-1, marginBottom:16 }}>
            خدماتنا التقنية<br /><span className="grad-text">الشاملة</span>
          </h1>
          <p style={{ fontSize:16, color:'#7c6f9e', maxWidth:520, margin:'0 auto', lineHeight:1.85 }}>
            نغطي كافة احتياجاتك الرقمية بأحدث التقنيات المختبرة عالمياً.
          </p>
        </div>
      </section>

      {/* Main services */}
      <section style={{ padding:'40px 0 80px' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:22 }}>
            {[
              { icon:<Code2 size={26}/>, color:'#9333ea', title:'تطوير مواقع الويب', desc:'مواقع وتطبيقات ويب فائقة السرعة مع لوحات تحكم ذكية وديناميكية لتتبع أعمالك بدقة متناهية.', tags:['Next.js 15','PHP Laravel','Tailwind','Redux'], features:['أداء Lighthouse 100/100','سيو متقدم','PWA جاهز','تكامل API كامل'] },
              { icon:<Smartphone size={26}/>, color:'#ec4899', title:'تطبيقات الهاتف الذكي', desc:'تطبيقات Cross-Platform تعمل بكفاءة على Android وiOS مع تجربة مستخدم سلسة وربط APIs متكامل.', tags:['Flutter','React Native','RESTful APIs'], features:['iOS + Android','Push Notifications','Offline Mode','App Store جاهز'] },
              { icon:<Palette size={26}/>, color:'#f97316', title:'تصميم UI/UX', desc:'واجهات بصرية راقية تجمع البساطة والأناقة لضمان سهولة تصفح العميل وزيادة معدل التحويل.', tags:['Figma Pro','Prototyping','Design Systems'], features:['تجربة مستخدم محللة','ماكأب تفاعلي','Design Tokens','Handoff كامل'] },
              { icon:<Shield size={26}/>, color:'#06b6d4', title:'أنظمة LMS التعليمية', desc:'منصات تعليمية متكاملة مع بوابات للطلاب والمحاضرين وإدارة الاختبارات والتقارير والاشتراكات.', tags:['LMS','E-Learning','Dashboard'], features:['إدارة الطلاب','نظام الامتحانات','تقارير متقدمة','نظام اشتراكات'] },
              { icon:<Zap size={26}/>, color:'#eab308', title:'أنظمة الكاشير والـ POS', desc:'تطبيقات مخصصة للمطاعم والشركات. أنظمة كاشير سريعة وموثوقة مبنية بـ Tauri وRust.', tags:['Tauri','Rust','POS'], features:['سريع وخفيف','طباعة فواتير','إدارة مخزون','تقارير يومية'] },
              { icon:<TrendingUp size={26}/>, color:'#8b5cf6', title:'الهوية البصرية والـ Branding', desc:'تصميم هويات بصرية ولوجو احترافي وتصاميم سوشيال ميديا وبوستات موسمية تعكس شخصية علامتك.', tags:['Logo Design','Brand Identity','Social Media'], features:['لوجو متعدد الاستخدام','Brand Guidelines','كيت سوشيال','بوستات موسمية'] },
            ].map((s,i) => (
              <FadeIn key={i} delay={i*0.07}>
                <div className="glass card-hover" style={{ borderRadius:20, padding:28, border:'1px solid rgba(255,255,255,0.07)', height:'100%' }}>
                  <div style={{ width:52, height:52, borderRadius:14, background:`${s.color}15`, border:`1px solid ${s.color}25`, display:'flex', alignItems:'center', justifyContent:'center', color:s.color, marginBottom:20 }}>{s.icon}</div>
                  <h3 style={{ fontSize:18, fontWeight:700, color:'#fff', marginBottom:10 }}>{s.title}</h3>
                  <p style={{ fontSize:14, color:'#7c6f9e', lineHeight:1.75, marginBottom:16 }}>{s.desc}</p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:18 }}>
                    {s.tags.map(t => <span key={t} className="tech-pill">{t}</span>)}
                  </div>
                  <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:6 }}>
                    {s.features.map(f => (
                      <li key={f} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#b0a8c8' }}>
                        <span style={{ color:s.color, fontSize:16 }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section style={{ padding:'60px 0 80px', background:'rgba(17,13,31,0.5)' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <FadeIn>
            <div style={{ textAlign:'center', marginBottom:44 }}>
              <div className="tag" style={{ margin:'0 auto 14px' }}>TECH STACK</div>
              <h2 style={{ fontSize:'clamp(24px,3vw,38px)', fontWeight:900, color:'#fff', letterSpacing:-0.5 }}>التقنيات التي نتقنها</h2>
            </div>
          </FadeIn>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(110px,1fr))', gap:12 }}>
            {[
              ['⚛️','React','Frontend'],['▲','Next.js','SSR/SSG'],['🐘','Laravel','Backend'],
              ['🐦','Flutter','Mobile'],['🟡','React Native','Mobile'],['🗃️','PostgreSQL','Database'],
              ['🔴','Redis','Cache'],['☁️','AWS','Cloud'],['▲','Vercel','Deploy'],
              ['🎨','Tailwind','Styling'],['🦀','Rust','Systems'],['🖼️','Figma','Design'],
            ].map(([em,nm,cat],i) => (
              <FadeIn key={i} delay={i*0.04}>
                <div className="glass card-hover" style={{ borderRadius:12, padding:'14px 10px', border:'1px solid rgba(255,255,255,0.06)', textAlign:'center', cursor:'default' }}>
                  <div style={{ fontSize:22, marginBottom:6 }}>{em}</div>
                  <div style={{ fontSize:12, fontWeight:700, color:'#fff' }}>{nm}</div>
                  <div style={{ fontSize:10, color:'#7c6f9e', marginTop:2, fontFamily:'Space Mono,monospace' }}>{cat}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding:'60px 24px 80px', textAlign:'center' }}>
        <h2 style={{ fontSize:'clamp(22px,3vw,36px)', fontWeight:900, color:'#fff', marginBottom:14 }}>جاهز لتبدأ؟</h2>
        <p style={{ color:'#7c6f9e', marginBottom:28 }}>تواصل معنا واحصل على استشارة مجانية تحدد احتياجاتك بدقة.</p>
        <Link to="/contact" className="btn-grad" style={{ display:'inline-flex' }}><span>ابدأ مشروعك</span><ArrowLeft size={16}/></Link>
      </section>
    </div>
  )
}

// ── PORTFOLIO ─────────────────────────────────────────────────────
export function Portfolio() {
  const [filter, setFilter] = useState('all')
  const projects = [
    { emoji:'🛒', cat:'web', catLabel:'E-Commerce', title:'بوابة تجارة إلكترونية متكاملة', desc:'متجر إلكتروني فائق السرعة مع لوحة تحكم لإدارة الطلبات والمخزون وتحليلات المبيعات.', grad:'rgba(147,51,234,0.15),rgba(10,6,18,0.8)', tags:['Next.js','Laravel','Stripe'] },
    { emoji:'🎓', cat:'system', catLabel:'Education', title:'منصة LMS تعليمية', desc:'نظام تعليمي متكامل مع بوابات الطلاب والمحاضرين وإدارة الاختبارات والاشتراكات.', grad:'rgba(236,72,153,0.15),rgba(10,6,18,0.8)', tags:['React','Node.js','PostgreSQL'] },
    { emoji:'🏥', cat:'web', catLabel:'Medical', title:'نظام إدارة عيادات بيطرية', desc:'حل سحابي لتنظيم المواعيد والسجلات الطبية وفلاتر بحث سريعة.', grad:'rgba(249,115,22,0.15),rgba(10,6,18,0.8)', tags:['Laravel','Vue.js','MySQL'] },
    { emoji:'📱', cat:'mobile', catLabel:'Mobile App', title:'تطبيق توصيل وخدمات محلية', desc:'تطبيق Cross-Platform لخدمات التوصيل مع تتبع الطلبات حياً.', grad:'rgba(6,182,212,0.15),rgba(10,6,18,0.8)', tags:['Flutter','Firebase','Maps API'] },
    { emoji:'🍽️', cat:'system', catLabel:'POS System', title:'نظام كاشير لسلسلة مطاعم', desc:'تطبيق POS سريع مبني بـ Tauri وRust لإدارة الطلبات والمخزون.', grad:'rgba(234,179,8,0.15),rgba(10,6,18,0.8)', tags:['Tauri','Rust','SQLite'] },
    { emoji:'👗', cat:'design', catLabel:'Branding', title:'هوية بصرية M&R للأزياء', desc:'تصميم هوية بصرية كاملة ولوجو وكيت سوشيال ميديا.', grad:'rgba(139,92,246,0.15),rgba(10,6,18,0.8)', tags:['Figma','Illustrator','Brand'] },
  ]
  const filtered = filter === 'all' ? projects : projects.filter(p => p.cat === filter)

  return (
    <div style={{ paddingTop:68 }}>
      <section style={{ padding:'80px 0 60px', textAlign:'center' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <div className="tag" style={{ margin:'0 auto 16px' }}>PORTFOLIO</div>
          <h1 style={{ fontSize:'clamp(30px,4vw,54px)', fontWeight:900, color:'#fff', letterSpacing:-1, marginBottom:16 }}>
            معرض الأعمال<br /><span className="grad-text">والمشاريع</span>
          </h1>
          <p style={{ fontSize:16, color:'#7c6f9e', maxWidth:500, margin:'0 auto', lineHeight:1.85 }}>أنظمة حية طورناها من الصفر وحققت نتائج ملموسة لأصحابها.</p>
        </div>
      </section>

      <section style={{ padding:'20px 0 80px' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          {/* Filter */}
          <div style={{ display:'flex', gap:8, marginBottom:40, flexWrap:'wrap' }}>
            {[['all','الكل'],['web','مواقع'],['mobile','تطبيقات'],['system','أنظمة'],['design','تصميم']].map(([v,l]) => (
              <button key={v} onClick={() => setFilter(v)} style={{
                background: filter===v ? 'linear-gradient(135deg,#9333ea,#ec4899)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${filter===v ? 'transparent' : 'rgba(255,255,255,0.09)'}`,
                color: filter===v ? '#fff' : '#7c6f9e', padding:'7px 18px', borderRadius:30,
                fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'Cairo,sans-serif', transition:'all 0.2s',
              }}>{l}</button>
            ))}
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:22 }}>
            {filtered.map((p,i) => (
              <FadeIn key={p.title} delay={i*0.07}>
                <div className="glass port-card card-hover" style={{ borderRadius:20, overflow:'hidden', border:'1px solid rgba(255,255,255,0.07)', cursor:'pointer' }}>
                  <div className="port-card-img" style={{ background:`linear-gradient(135deg,${p.grad})`, position:'relative' }}>
                    <span style={{ fontSize:56 }}>{p.emoji}</span>
                    <div className="port-overlay" style={{ borderRadius:0 }}>
                      <span style={{ background:'#fff', color:'#0a0612', padding:'9px 20px', borderRadius:10, fontSize:13, fontWeight:700, fontFamily:'Cairo,sans-serif' }}>عرض التفاصيل</span>
                    </div>
                  </div>
                  <div style={{ padding:22 }}>
                    <div style={{ fontFamily:'Space Mono,monospace', fontSize:10, color:'#06b6d4', fontWeight:700, letterSpacing:1, marginBottom:8 }}>{p.catLabel}</div>
                    <h3 style={{ fontSize:17, fontWeight:700, color:'#fff', marginBottom:8 }}>{p.title}</h3>
                    <p style={{ fontSize:13, color:'#7c6f9e', lineHeight:1.7, marginBottom:14 }}>{p.desc}</p>
                    <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
                      {p.tags.map(t => <span key={t} className="tech-pill" style={{ fontSize:10 }}>{t}</span>)}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div style={{ marginTop:52, textAlign:'center', background:'rgba(17,13,31,0.7)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:20, padding:'40px 32px' }}>
              <h3 style={{ fontSize:22, fontWeight:800, color:'#fff', marginBottom:10 }}>مشروعك التالي يستحق أن يكون هنا</h3>
              <p style={{ fontSize:14, color:'#7c6f9e', marginBottom:24 }}>تواصل معنا واجعل مشروعك الرقمي التالي يبرز في معرض أعمالنا.</p>
              <Link to="/contact" className="btn-grad" style={{ display:'inline-flex' }}><span>ابدأ مشروعك</span><ArrowLeft size={16}/></Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}

// ── PRICING ───────────────────────────────────────────────────────
export function Pricing() {
  const [faq, setFaq] = useState(null)
  return (
    <div style={{ paddingTop:68 }}>
      <section style={{ padding:'80px 0 60px', textAlign:'center' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <div className="tag" style={{ margin:'0 auto 16px' }}>PRICING</div>
          <h1 style={{ fontSize:'clamp(30px,4vw,54px)', fontWeight:900, color:'#fff', letterSpacing:-1, marginBottom:16 }}>
            استثمار ذكي<br /><span className="grad-text">يناسب طموحك</span>
          </h1>
          <p style={{ fontSize:16, color:'#7c6f9e', maxWidth:500, margin:'0 auto', lineHeight:1.85 }}>أسعار واضحة وباقات مرنة مصممة لتدفع مشروعك للأمام فوراً.</p>
        </div>
      </section>

      <section style={{ padding:'30px 0 80px' }}>
        <div className="section-wrap" style={{ maxWidth:1100 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:22, alignItems:'start' }}>
            {[
              { name:'STARTUP', price:'20', currency:'$', note:'للمواقع التعريفية', feat:false, features:['تصميم UI/UX مخصص','تطوير Next.js متجاوب','حماية أساسية','لوحة تحكم بسيطة','سيو أساسي','دعم فني 14 يوم'], cta:'ابدأ بهذه الباقة' },
              { name:'BUSINESS', price:'200', currency:'$', note:'للمنصات والأنظمة الإدارية', feat:true, features:['هندسة Figma عالي الجودة','نظام حسابات وصلاحيات','لوحة تحكم متكاملة','ربط بوابات الدفع والـ APIs','كود نظيف + سيو متطور','دعم فني شهر كامل'], cta:'اختر هذه الباقة' },
              { name:'ENTERPRISE', price:'?', currency:'', note:'للمنصات الضخمة وتطبيقات الموبايل', feat:false, features:['نظام شامل ويب + iOS + Android','معمارية سحابية متوسعة','تشفير سيبراني متقدم','تكامل مع خدمات طرف ثالث','دعم فني مستمر','استشارات استراتيجية دورية'], cta:'ناقش المتطلبات' },
            ].map((plan,i) => (
              <FadeIn key={i} delay={i*0.1}>
                <div className={`glass card-hover ${plan.feat ? 'price-card-feat' : ''}`} style={{ borderRadius:20, padding:30, border:'1px solid rgba(255,255,255,0.07)', position:'relative', overflow:'hidden' }}>
                  {plan.feat && (
                    <div style={{ position:'absolute', top:-1, left:'50%', transform:'translateX(-50%)', background:'linear-gradient(135deg,#9333ea,#ec4899)', color:'#fff', fontSize:10, fontWeight:800, padding:'4px 16px', borderRadius:'0 0 10px 10px', whiteSpace:'nowrap', fontFamily:'Cairo,sans-serif' }}>الأكثر طلباً</div>
                  )}
                  <div style={{ fontFamily:'Space Mono,monospace', fontSize:11, color:'#7c6f9e', letterSpacing:2, marginBottom:10, marginTop: plan.feat ? 14 : 0 }}>{plan.name}</div>
                  <div style={{ display:'flex', alignItems:'baseline', gap:4, marginBottom:6 }}>
                    <span style={{ fontFamily:'Space Mono,monospace', fontSize:42, fontWeight:700, color:'#fff', lineHeight:1 }}>{plan.currency}{plan.price}</span>
                    {plan.price !== '?' && <span style={{ fontSize:14, color:'#7c6f9e' }}>+</span>}
                  </div>
                  <div style={{ fontSize:13, color:'#7c6f9e', marginBottom:24 }}>{plan.note}</div>
                  <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10, marginBottom:28, borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:20 }}>
                    {plan.features.map(f => (
                      <li key={f} style={{ display:'flex', alignItems:'flex-start', gap:10, fontSize:13, color:'#b0a8c8' }}>
                        <CheckCircle size={15} color="#9333ea" style={{ flexShrink:0, marginTop:1 }} />{f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={plan.feat ? 'btn-grad' : 'btn-outline'} style={{ display:'flex', width:'100%', justifyContent:'center', fontSize:14 }}>
                    <span>{plan.cta}</span>
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding:'40px 0 80px', background:'rgba(17,13,31,0.5)' }}>
        <div className="section-wrap" style={{ maxWidth:720 }}>
          <FadeIn>
            <div style={{ textAlign:'center', marginBottom:44 }}>
              <div className="tag" style={{ margin:'0 auto 14px' }}>FAQ</div>
              <h2 style={{ fontSize:'clamp(24px,3vw,38px)', fontWeight:900, color:'#fff', letterSpacing:-0.5 }}>أسئلة شائعة</h2>
            </div>
          </FadeIn>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[
              ['هل الكود البرمجي ملكي بالكامل بعد التسليم؟','بكل تأكيد. بمجرد انتهاء المشروع، يتم نقل ملكية الكود المصدري كاملاً إليك عبر مستودع GitHub خاص وتصبح لك الأحقية المطلقة دون أي شروط.'],
              ['كيف أتابع سير العمل على مشروعي؟','نشارك رابطاً تجريبياً حياً (Staging Link) يُحدَّث فورياً أولاً بأول لتتمكن من تجربة المنصة طوال فترة التطوير بشفافية كاملة.'],
              ['هل يمكن إضافة ميزات جديدة مستقبلاً؟','نعم تماماً. كودنا مبني على معمارية مرنة ونظيفة تسمح بإضافة أي ميزة في أي وقت دون الحاجة لإعادة بناء النظام من الصفر.'],
              ['كم يستغرق تطوير المشروع؟','يعتمد على حجمه. المواقع البسيطة 3-7 أيام، الأنظمة المتوسطة 2-4 أسابيع، والمشاريع الضخمة تُحدد مدتها بدقة في جلسة الاستشارة.'],
              ['هل تعملون مع عملاء خارج مصر؟','نعم، نعمل مع عملاء من جميع الدول العربية وخارجها. كل التواصل والتسليم يتم عن بُعد بسهولة تامة.'],
            ].map(([q,a],i) => (
              <FadeIn key={i} delay={i*0.06}>
                <div className={`faq-item glass ${faq===i ? 'open' : ''}`} style={{ borderRadius:14, border:'1px solid rgba(255,255,255,0.07)', overflow:'hidden', cursor:'pointer' }}
                  onClick={() => setFaq(faq===i ? null : i)}>
                  <div style={{ padding:'17px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:12 }}>
                    <span style={{ fontSize:15, fontWeight:700, color:'#fff', fontFamily:'Cairo,sans-serif' }}>{q}</span>
                    <span className="faq-chevron" style={{ color:'#7c6f9e', fontSize:18, flexShrink:0 }}>▾</span>
                  </div>
                  <div className="faq-body" style={{ padding: faq===i ? '0 20px 18px' : '0 20px' }}>
                    <p style={{ fontSize:14, color:'#7c6f9e', lineHeight:1.8, borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:14 }}>{a}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// ── CONTACT ───────────────────────────────────────────────────────
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

const WA_BASE = 'https://chat.whatsapp.com/GA1WFOEnIMt6CNiVbMHYkC'

export function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', type:'موقع ويب أو لوحة تحكم', budget:'باقة Startup (من $20)', details:'' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `🚀 طلب مشروع جديد — Coding Corner\n\n👤 الاسم: ${form.name}\n📱 الواتساب: ${form.phone}\n💻 نوع المشروع: ${form.type}\n💰 الميزانية: ${form.budget}\n\n📝 التفاصيل:\n"${form.details}"\n\n✅ تم الإرسال عبر الموقع الرسمي.`
    window.open(`${WA_BASE}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div style={{ paddingTop:68 }}>
      <section style={{ padding:'80px 0 60px', textAlign:'center' }}>
        <div className="section-wrap" style={{ maxWidth:1200 }}>
          <div className="tag" style={{ margin:'0 auto 16px' }}>CONTACT</div>
          <h1 style={{ fontSize:'clamp(30px,4vw,54px)', fontWeight:900, color:'#fff', letterSpacing:-1, marginBottom:16 }}>
            هيا نبدأ<br /><span className="grad-text">معاً</span>
          </h1>
          <p style={{ fontSize:16, color:'#7c6f9e', maxWidth:480, margin:'0 auto', lineHeight:1.85 }}>
            استشارة مجانية نتعرف فيها على فكرتك ونضع خارطة طريق مشروعك الرقمي.
          </p>
        </div>
      </section>

      <section style={{ padding:'30px 0 80px' }}>
        <div className="section-wrap" style={{ maxWidth:1100 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1.6fr', gap:44, alignItems:'start' }}>
            {/* Info */}
            <div>
              <FadeIn>
                <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                  {[
                    { icon:<Mail size={18}/>, color:'#9333ea', title:'البريد الإلكتروني', value:'codingcorner6@gmail.com', href:'mailto:codingcorner6@gmail.com' },
                    { icon:<Phone size={18}/>, color:'#ec4899', title:'م. أحمد المنشاوي', value:'01286552467', href:'tel:+201286552467' },
                    { icon:<Phone size={18}/>, color:'#f97316', title:'م. إسلام مكي', value:'01002337574', href:'tel:+201002337574' },
                    { icon:<MapPin size={18}/>, color:'#06b6d4', title:'الموقع', value:'كفر الشيخ، مصر 🇪🇬' },
                    { icon:<Clock size={18}/>, color:'#eab308', title:'ساعات العمل', value:'متاحون 24/7 لخدمتك' },
                  ].map((item,i) => (
                    <div key={i} className="glass card-hover" style={{ borderRadius:14, padding:'16px 18px', border:'1px solid rgba(255,255,255,0.07)', display:'flex', gap:14, alignItems:'flex-start' }}>
                      <div style={{ width:40, height:40, borderRadius:10, background:`${item.color}15`, border:`1px solid ${item.color}25`, display:'flex', alignItems:'center', justifyContent:'center', color:item.color, flexShrink:0 }}>{item.icon}</div>
                      <div>
                        <div style={{ fontSize:12, color:'#7c6f9e', marginBottom:3, fontWeight:600 }}>{item.title}</div>
                        {item.href
                          ? <a href={item.href} style={{ fontSize:14, color:'#9333ea', textDecoration:'none', fontFamily: item.href.startsWith('tel') ? 'Space Mono,monospace' : 'Cairo,sans-serif', wordBreak:'break-all' }}>{item.value}</a>
                          : <div style={{ fontSize:14, color:'#e8e0f5', fontFamily:'Cairo,sans-serif' }}>{item.value}</div>
                        }
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div style={{ marginTop:20, display:'flex', gap:10 }}>
                  <a href="https://www.facebook.com/profile.php?id=100089884247544" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ flex:1, justifyContent:'center', padding:'11px 16px', fontSize:13 }}>
                    <span>فيسبوك</span>
                  </a>
                  <a href={`https://wa.me/201286552467?text=${encodeURIComponent('مرحباً')}`} target="_blank" rel="noopener noreferrer" className="btn-grad" style={{ flex:1, justifyContent:'center', padding:'11px 16px', fontSize:13 }}>
                    <span>واتساب</span>
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <FadeIn delay={0.1}>
              <div className="glass" style={{ borderRadius:20, padding:32, border:'1px solid rgba(255,255,255,0.08)' }}>
                <h3 style={{ fontSize:20, fontWeight:800, color:'#fff', marginBottom:6, fontFamily:'Cairo,sans-serif' }}>أرسل لنا مشروعك</h3>
                <p style={{ fontSize:13, color:'#7c6f9e', marginBottom:24, fontFamily:'Cairo,sans-serif' }}>سنتواصل معك خلال ساعات قليلة.</p>

                {sent && (
                  <div style={{ background:'rgba(16,185,129,0.1)', border:'1px solid rgba(16,185,129,0.2)', borderRadius:12, padding:'14px 18px', marginBottom:20, color:'#10b981', fontSize:14, fontFamily:'Cairo,sans-serif', display:'flex', alignItems:'center', gap:10 }}>
                    <CheckCircle size={18}/> تم الإرسال! سيفتح واتساب الجروب تلقائياً.
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
                    {[
                      { id:'name', label:'الاسم الكريم', ph:'أحمد محمد', type:'text' },
                      { id:'phone', label:'رقم الواتساب', ph:'010...', type:'tel' },
                    ].map(f => (
                      <div key={f.id}>
                        <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#b0a8c8', marginBottom:7, fontFamily:'Cairo,sans-serif' }}>{f.label}</label>
                        <input type={f.type} required value={form[f.id]} onChange={e => setForm(p => ({...p,[f.id]:e.target.value}))}
                          placeholder={f.ph}
                          style={{ width:'100%', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:11, padding:'12px 14px', color:'#e8e0f5', fontSize:14, outline:'none', fontFamily:'Cairo,sans-serif', direction:'rtl', transition:'border-color 0.2s' }}
                          onFocus={e => e.target.style.borderColor='rgba(147,51,234,0.5)'}
                          onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.1)'} />
                      </div>
                    ))}
                  </div>

                  {[
                    { id:'type', label:'نوع المشروع', tag:'select', opts:['موقع ويب أو لوحة تحكم','تطبيق موبايل (iOS & Android)','متجر تجارة إلكترونية','نظام LMS تعليمي','نظام كاشير / POS','هوية بصرية وتصميم'] },
                    { id:'budget', label:'الميزانية التقريبية', tag:'select', opts:['باقة Startup (من $20)','باقة Business (من $200)','مشروع Enterprise (سعر خاص)'] },
                  ].map(f => (
                    <div key={f.id}>
                      <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#b0a8c8', marginBottom:7, fontFamily:'Cairo,sans-serif' }}>{f.label}</label>
                      <select value={form[f.id]} onChange={e => setForm(p => ({...p,[f.id]:e.target.value}))}
                        style={{ width:'100%', background:'rgba(10,6,18,0.9)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:11, padding:'12px 14px', color:'#e8e0f5', fontSize:14, outline:'none', fontFamily:'Cairo,sans-serif', cursor:'pointer' }}>
                        {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}

                  <div>
                    <label style={{ display:'block', fontSize:13, fontWeight:600, color:'#b0a8c8', marginBottom:7, fontFamily:'Cairo,sans-serif' }}>تفاصيل الرؤية والمشروع</label>
                    <textarea required rows={4} value={form.details} onChange={e => setForm(p => ({...p,details:e.target.value}))}
                      placeholder="اشرح فكرتك، الصفحات المطلوبة، الميزات الأساسية..."
                      style={{ width:'100%', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:11, padding:'12px 14px', color:'#e8e0f5', fontSize:14, outline:'none', fontFamily:'Cairo,sans-serif', direction:'rtl', resize:'vertical', transition:'border-color 0.2s' }}
                      onFocus={e => e.target.style.borderColor='rgba(147,51,234,0.5)'}
                      onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.1)'} />
                  </div>

                  <button type="submit" className="btn-grad" style={{ width:'100%', justifyContent:'center', marginTop:4, fontSize:15 }}>
                    <span>إرسال المشروع وفتح الواتساب</span>
                    <Send size={16}/>
                  </button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  )
}

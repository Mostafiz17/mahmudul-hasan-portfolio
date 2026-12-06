import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, Menu, X, Mail, MapPin, Phone, Linkedin, Facebook, GraduationCap, BriefcaseBusiness, Users, Award, Lightbulb, Target, Quote } from 'lucide-react'
import './styles.css'

const navItems = ['About', 'Education', 'Experience', 'Leadership', 'Skills', 'Achievements', 'Contact']
const experiences = [
  { role: 'Customer Representative', company: 'Rokomari.com', note: 'Part-time professional experience in a customer representative role.' },
  { role: 'Manager', company: 'Panjabi Bazar', note: 'Experience in a managerial role within a business environment.' },
  { role: 'Sales Executive', company: 'Fruit Basket', note: 'Professional exposure to sales and customer-facing work.' },
]
const leadership = [
  { role: 'Secretary General', org: 'RoktoShongho Foundation', detail: 'Served in a leadership position within a foundation focused on community-related activities.' },
  { role: 'Associate Member & Zonal Secretary', org: 'Road Safety Movement', detail: 'Participated in organizational and community activities related to road safety awareness.' },
  { role: 'Former Project Officer', org: 'Interact Club of Dhaka Paramount', detail: 'Contributed to organizational and project-related activities.' },
  { role: 'Senior Patrol Leader (SPL)', org: 'International Training Camp · Bangladesh Scouts', detail: 'Led a 16-member team during an eight-day international training camp.' },
  { role: 'Campaign Management Head', org: 'Two-Day Campaign', detail: 'Took responsibility for campaign management during a two-day campaign.' },
]
const softSkills = ['Communication', 'Leadership', 'Teamwork', 'Problem-solving', 'Critical thinking', 'Negotiation', 'Time management', 'Presentation', 'Research', 'Project management', 'Decision-making']
const activities = ['Road Safety Awareness Program', 'Blood Donation & Awareness Campaign', 'COVID-19 Awareness Program', 'Vaccination Camp', 'Computer Skills Development Camp', 'Medical Camp', 'Bangladesh History-Based General Knowledge Competition']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">MH</span><span>MAHMUDUL HASAN<span className="brand-sub">PERSONAL PORTFOLIO</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}</nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> BBA STUDENT · DHAKA, BANGLADESH</div>
          <h1>Mahmudul<br/><span>Hasan.</span></h1>
          <p className="hero-role">Aspiring Business Analyst</p>
          <p className="hero-intro">I’m a Business Administration student interested in understanding how organizations work, solving practical business challenges, and turning knowledge into meaningful impact.</p>
          <div className="hero-actions"><a className="button button-primary" href="#about">Discover my story <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowDownRight size={17}/></a></div>
          <div className="hero-meta"><span><MapPin size={15}/> Dhaka, Bangladesh</span><span><GraduationCap size={16}/> East West University</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><div className="portrait-placeholder"><span>MH</span><small>PROFILE PHOTO</small></div><div className="portrait-caption"><span className="caption-dot"/> OPEN TO LEARNING & OPPORTUNITIES</div></div>
          <div className="hero-index">01 <span/> 08</div>
          <div className="hero-note">Curious by nature.<br/>Business-minded by choice.</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section section-light" id="about"><div className="section-wrap two-col">
        <div><div className="section-kicker">01 / ABOUT ME</div><h2>Learning today.<br/><em>Building for tomorrow.</em></h2></div>
        <div className="about-body"><p className="lead">I’m Mahmudul Hasan, a BBA student at East West University with a growing interest in business analysis, marketing, accounting, and management.</p><p>My interest in business was influenced by my family background, particularly my father. That early influence encouraged me to explore how businesses operate and how practical knowledge can create opportunities.</p><p>I believe business is not only about generating profit. It is also about creating value, solving problems, and contributing to society. I’m focused on strengthening my analytical thinking, communication, and professional capabilities through education and real-world experiences.</p><div className="traits"><span>Thoughtful</span><span>Optimistic</span><span>Realistic</span></div></div>
      </div></section>

      <section className="section section-navy" id="education"><div className="section-wrap"><div className="section-kicker light-kicker">02 / EDUCATION</div><div className="section-heading-row"><h2>My academic<br/><em>foundation.</em></h2><p>Building a strong understanding of business, people, and the decisions that move organizations forward.</p></div>
        <div className="education-grid"><article className="edu-card featured"><span className="card-number">01</span><GraduationCap className="card-icon"/><div className="edu-year">CURRENT · EXPECTED 2030</div><h3>Bachelor of Business Administration</h3><p>East West University</p><span className="edu-detail">1st Year · 1st Semester</span></article><article className="edu-card"><span className="card-number">02</span><div className="edu-year">2024</div><h3>Higher Secondary Certificate</h3><p>Dhaka City College</p></article><article className="edu-card"><span className="card-number">03</span><div className="edu-year">2022</div><h3>Secondary School Certificate</h3><p>Civil Aviation School & College</p></article></div>
      </div></section>

      <section className="section section-light" id="experience"><div className="section-wrap"><div className="section-kicker">03 / PROFESSIONAL EXPERIENCE</div><div className="section-heading-row"><h2>Learning through<br/><em>experience.</em></h2><p>Exposure to different working environments has helped me develop an understanding of customer interaction, management, and sales.</p></div><div className="experience-list">{experiences.map((item, i) => <article className="experience-item" key={item.company}><span className="experience-no">0{i+1}</span><div><h3>{item.role}</h3><p className="company">{item.company}</p></div><p className="experience-note">{item.note}</p><BriefcaseBusiness className="experience-icon"/></article>)}</div><p className="fine-print">Role dates and detailed responsibilities can be added when confirmed.</p></div></section>

      <section className="section section-blue" id="leadership"><div className="section-wrap"><div className="section-kicker light-kicker">04 / LEADERSHIP & COMMUNITY</div><div className="section-heading-row"><h2>Leadership with<br/><em>purpose.</em></h2><p>Community involvement has given me opportunities to collaborate, take responsibility, and contribute to shared goals.</p></div><div className="leadership-grid">{leadership.map((item, i) => <article className="lead-card" key={item.org}><span className="lead-no">0{i+1}</span><Users size={21}/><h3>{item.role}</h3><p className="lead-org">{item.org}</p><p className="lead-detail">{item.detail}</p></article>)}</div><div className="activities"><h3>Community activities & events</h3><div className="activity-tags">{activities.map(a => <span key={a}>{a}</span>)}</div></div></div></section>

      <section className="section section-light" id="skills"><div className="section-wrap skills-layout"><div><div className="section-kicker">05 / SKILLS & COMPETENCIES</div><h2>Skills I’m<br/><em>developing.</em></h2><p className="skills-intro">A combination of interpersonal strengths and everyday digital tools that support effective work and collaboration.</p><div className="tool-block"><h3>Digital tools</h3><div className="tool-list"><span>Microsoft Word</span><span>Google Docs</span><span>Google Sheets</span></div></div></div><div className="skills-panel"><div className="skills-panel-title"><Lightbulb size={19}/> BUSINESS & PROFESSIONAL SKILLS</div><div className="skill-list">{softSkills.map((skill, i) => <div className="skill-row" key={skill}><span>{skill}</span><span className="skill-index">{String(i+1).padStart(2,'0')}</span></div>)}</div><div className="languages"><h3>Languages</h3><div><span>Bangla</span><b>Native</b></div><div><span>English</span><b>Intermediate</b></div><div><span>Hindi</span><b>Intermediate</b></div><div><span>Italian</span><b>To be confirmed</b></div></div></div></div></section>

      <section className="section section-navy" id="achievements"><div className="section-wrap"><div className="section-kicker light-kicker">06 / AWARDS & RECOGNITION</div><div className="section-heading-row"><h2>Recognition<br/><em>that motivates.</em></h2><p>Recognition connected to community development and service through scouting.</p></div><div className="awards-grid"><article className="award-card"><Award size={25}/><span className="award-label">COMMUNITY RECOGNITION</span><h3>Community Development Award</h3><p>Bangladesh Scouts</p></article><article className="award-card"><Award size={25}/><span className="award-label">INTERNATIONAL RECOGNITION</span><h3>Messenger of Peace</h3><p>World Organization of the Scout Movement (WOSM)</p></article></div></div></section>

      <section className="section section-light interests"><div className="section-wrap interests-grid"><div><div className="section-kicker">07 / DIRECTION</div><h2>Where I’m<br/><em>heading.</em></h2></div><div><div className="interest-card"><Target/><div><h3>Career goal</h3><p>To build a career as a Business Analyst by learning to understand business problems, analyze information, evaluate opportunities, and support effective decisions.</p></div></div><div className="interest-card"><Quote/><div><h3>My perspective</h3><blockquote>“A job can sustain a single family, whereas a business can sustain an entire nation.”</blockquote><p className="quote-note">A perspective that reflects my interest in business and its potential contribution to national development.</p></div></div><div className="interest-tags"><span>Business analysis</span><span>Marketing</span><span>Accounting</span><span>Management</span><span>Travel</span><span>Cricket</span><span>Food exploration</span></div></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-wrap"><div><div className="section-kicker light-kicker">08 / CONTACT</div><h2>Let’s start a<br/><em>conversation.</em></h2><p>I’m interested in connecting with people, learning from professionals, and exploring opportunities that support my academic and career development.</p></div><div className="contact-details"><a href="mailto:mahmudulhasan913913@gmail.com"><Mail/> <span>mahmudulhasan913913@gmail.com</span><ArrowUpRight/></a><a href="tel:1789014458"><Phone/> <span>1789014458</span><ArrowUpRight/></a><div><MapPin/><span>Dhaka, Bangladesh</span></div><a href="https://www.facebook.com/GoodBoy.web1" target="_blank" rel="noreferrer"><Facebook/><span>Facebook profile</span><ArrowUpRight/></a></div></div></section>
    </main>
    <footer className="footer"><div className="section-wrap footer-inner"><a className="brand footer-brand" href="#home"><span className="brand-mark">MH</span><span>MAHMUDUL HASAN<span className="brand-sub">PERSONAL PORTFOLIO</span></span></a><p>Designed to document a journey of learning and growth.</p><span>© {new Date().getFullYear()} Mahmudul Hasan</span></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)

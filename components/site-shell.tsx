'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AvatarLogo } from '@/components/brand/avatar-logo'

const nav = [{ label: 'Products', href: '/products' }, { label: 'Services', href: '/services' }, { label: 'Workshop', href: '/workshop' }, { label: 'About', href: '/about' }]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><AvatarLogo/><button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button><nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">{nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={15}/></Link></nav><span className="header-index">SYS. 001 / ONLINE</span></header>
}

export function SiteFooter() {
 return <footer className="site-footer"><div className="footer-top"><AvatarLogo size={42} reversed/><p>A LITTLE CHAOS.<br/>A LOT OF ENGINEERING.</p><Link className="footer-contact" href="/contact">Got a weird one? <ArrowUpRight size={17}/></Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AVATAR SYSTEMS WORKSHOP</span><span>BUILT FOR THE BITS BETWEEN.</span><div><Link href="/products">PRODUCTS</Link><Link href="/services">SERVICES</Link><Link href="/about">ABOUT</Link></div></div></footer>
}

export function ContactForm() {
 const [topic, setTopic] = useState('Other')
 const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@avatar.net.id'
 return <form className="contact-form" action={`mailto:${email}`} method="get" encType="text/plain"><label>Your name<input name="name" autoComplete="name" placeholder="What should we call you?" required/></label><label>Your email<input type="email" name="email" autoComplete="email" placeholder="you@somewhere.net" required/></label><label>What&apos;s the situation?<select name="topic" value={topic} onChange={e => setTopic(e.target.value)}>{['Products','Networking','Hosting','Software development','Automation','Maintenance','Other'].map(item=><option key={item}>{item}</option>)}</select></label><label>The useful details<textarea name="message" rows={5} placeholder="Start with the bit that is being weird." required/></label><button className="button button-acid" type="submit">Open email draft <ArrowUpRight size={17}/></button><p className="form-note">This opens your email app with the details filled in. Nothing gets submitted to a mystery server.</p></form>
}

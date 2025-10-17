"use client";
import { motion } from 'framer-motion'

import React from 'react'

export default function UmairOnePager(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">
      {/* Header */}
      <header className="fixed w-full z-40 bg-white/60 backdrop-blur-md shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-teal-400 flex items-center justify-center text-white font-bold">UD</div>
            <div>
              <div className="font-semibold">Umair Digital</div>
              <div className="text-xs text-slate-500">Web • Software • Growth</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#work" className="hover:text-indigo-600">Work</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#contact" className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:opacity-95">Get a Quote</a>
          </nav>
          <div className="md:hidden">
            <a href="#contact" className="px-3 py-2 bg-indigo-600 text-white rounded-md text-sm">Quote</a>
          </div>
        </div>
      </header>

      <main className="pt-28">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-4xl md:text-5xl font-extrabold leading-tight">
              We build <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-400">fast, SEO-friendly</span> websites that convert visitors into customers.
            </motion.h1>
            <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.15}} className="mt-6 text-slate-600 max-w-xl">
              Umair Digital combines rock-solid backend engineering with clean, high-converting front-ends. We offer web design, custom development, software solutions and lead generation for startups and small businesses.
            </motion.p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow">Get a Free Quote</a>
              <a href="#work" className="inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-slate-200 text-slate-700">View Work</a>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-500">
              <div className="flex flex-col">
                <span className="font-semibold text-slate-700">Avg Load</span>
                <span>1.2s</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-700">Lighthouse</span>
                <span>90+</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-700">SEO</span>
                <span>Structured Data</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-700">Support</span>
                <span>Deployment + Maintenance</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <motion.div initial={{scale:0.98, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.6}} className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-6">
              <div className="h-56 bg-gradient-to-br from-indigo-50 to-teal-50 rounded-xl flex items-center justify-center text-slate-400">Portfolio Preview</div>
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Featured Project</div>
                    <div className="text-sm text-slate-500">E-commerce redesign — +42% conversions</div>
                  </div>
                  <div className="text-xs text-slate-400">Case Study</div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="h-16 bg-slate-100 rounded" />
                  <div className="h-16 bg-slate-100 rounded" />
                  <div className="h-16 bg-slate-100 rounded" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-2xl font-bold">Our Services</h2>
            <p className="mt-2 text-slate-600 max-w-2xl">From pixel-perfect landing pages to complex web apps — we deliver performance and growth.</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-slate-50 rounded-lg shadow-sm">
                <div className="font-semibold">Web Design</div>
                <p className="mt-2 text-sm text-slate-500">Modern UI/UX, responsive, conversion focused landing pages.</p>
                <div className="mt-4 text-xs text-slate-400">Figma handoff available</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-lg shadow-sm">
                <div className="font-semibold">Web Development</div>
                <p className="mt-2 text-sm text-slate-500">Next.js, React, Django — fast, SEO friendly, maintainable code.</p>
                <div className="mt-4 text-xs text-slate-400">API integrations & automation</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-lg shadow-sm">
                <div className="font-semibold">Lead Generation</div>
                <p className="mt-2 text-sm text-slate-500">Landing pages, CRO, analytics and automated funnels that convert.</p>
                <div className="mt-4 text-xs text-slate-400">A/B testing & tracking</div>
              </div>

              <div className="p-6 bg-slate-50 rounded-lg shadow-sm">
                <div className="font-semibold">Custom Software</div>
                <p className="mt-2 text-sm text-slate-500">SaaS, internal tools, and integrations built to scale.</p>
                <div className="mt-4 text-xs text-slate-400">Secure, tested, documented</div>
              </div>
            </div>
          </div>
        </section>

        {/* Work / Portfolio */}
        <section id="work" className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Selected Work</h2>
            <a href="#contact" className="text-sm text-indigo-600">See more →</a>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map((i)=> (
              <article key={i} className="rounded-lg overflow-hidden shadow-sm bg-white">
                <div className="h-40 bg-slate-100 flex items-center justify-center text-slate-400">Project {i}</div>
                <div className="p-4">
                  <div className="font-semibold">Project Title {i}</div>
                  <div className="text-sm text-slate-500 mt-2">Short description of the problem solved and outcome.</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-indigo-50">
          <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold">About Umair Digital</h2>
              <p className="mt-4 text-slate-700">We are a small team focused on delivering measurable results. With strong backend expertise and practical design patterns, we help startups and SMBs launch faster and scale confidently.</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>• Custom web applications</li>
                <li>• Lead gen funnels & CRO</li>
                <li>• Ongoing maintenance & growth</li>
              </ul>
            </div>
            <div>
              <div className="rounded-xl bg-white p-6 shadow-md">
                <div className="font-semibold">Why choose us?</div>
                <div className="text-sm text-slate-600 mt-2">We pair backend reliability with marketing-focused front-end design to create websites that look great and perform even better.</div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-50 rounded">Fast Delivery</div>
                  <div className="p-3 bg-slate-50 rounded">SEO Ready</div>
                  <div className="p-3 bg-slate-50 rounded">Scalable</div>
                  <div className="p-3 bg-slate-50 rounded">Secure</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-indigo-600 to-teal-400 text-white rounded-xl p-8">
              <h3 className="text-xl font-bold">Ready to start?</h3>
              <p className="mt-3 text-sm">Tell us about your project and we’ll send a tailored plan and quote.</p>

              <div className="mt-6 space-y-3 text-sm">
                <div>📧 hello@umair.digital</div>
                <div>💬 WhatsApp: +92 300 1234567</div>
                <div>📍 Based in Karachi, Pakistan</div>
              </div>

              <div className="mt-6">
                <a href="https://wa.me/923001234567" target="_blank" rel="noreferrer" className="inline-block px-4 py-3 bg-white text-indigo-700 rounded-lg font-semibold">Message on WhatsApp</a>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <form action="https://formspree.io/f/placeholder" method="POST" className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <input name="name" required className="mt-2 w-full border border-slate-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input type="email" name="email" required className="mt-2 w-full border border-slate-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
                <div>
                  <label className="text-sm font-medium">Message</label>
                  <textarea name="message" rows="4" required className="mt-2 w-full border border-slate-200 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
                </div>
                <div className="flex items-center justify-between">
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold">Send Message</button>
                  <div className="text-sm text-slate-400">We reply within 24 hours</div>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
            <div>© {new Date().getFullYear()} Umair Digital — Built for startups</div>
            <div className="mt-3 md:mt-0">Privacy · Terms · Sitemap</div>
          </div>
        </footer>
      </main>
    </div>
  )
}

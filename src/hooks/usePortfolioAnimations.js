import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const bidirectional = {
  toggleActions: 'play reverse play reverse',
}

export function usePortfolioAnimations() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const hero = gsap.timeline({ defaults: { ease: 'power3.out' } })
      hero
        .from('.hero-kicker', { y: 28, opacity: 0, duration: 0.65 })
        .from('.hero-name', { y: 46, opacity: 0, duration: 0.85 }, '-=0.35')
        .from('.hero-role', { y: 22, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero-text', { y: 22, opacity: 0, duration: 0.6 }, '-=0.35')
        .from('.hero-actions', { y: 18, opacity: 0, duration: 0.55 }, '-=0.3')
        .from('.hero-visual', { y: 60, opacity: 0, scale: 0.92, duration: 0.95 }, '-=0.75')
        .from('.hero-badge', { scale: 0.5, opacity: 0, duration: 0.55 }, '-=0.4')
        .from('.hero-note', { y: 24, opacity: 0, duration: 0.55 }, '-=0.35')

      gsap.to('.hero-copy', {
        y: -50,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-visual', {
        y: 70,
        rotate: 2,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.blob-a', {
        y: 110,
        x: -30,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.blob-b', {
        y: -80,
        x: 40,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.blob-c', {
        y: -50,
        x: 20,
        ease: 'none',
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 56 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', end: 'bottom 12%', ...bidirectional },
          },
        )
      })

      gsap.utils.toArray('.reveal-left').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -70 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', end: 'bottom 12%', ...bidirectional },
          },
        )
      })

      gsap.utils.toArray('.reveal-right').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: 70 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', end: 'bottom 12%', ...bidirectional },
          },
        )
      })

      gsap.utils.toArray('.reveal-scale').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.9, y: 30 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', end: 'bottom 12%', ...bidirectional },
          },
        )
      })

      gsap.utils.toArray('.stagger-group').forEach((group) => {
        const cards = group.querySelectorAll('.stagger-card')
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50, scale: 0.94 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 84%', end: 'bottom 10%', ...bidirectional },
          },
        )
      })

      gsap.utils.toArray('.chip-row').forEach((row) => {
        const chips = row.querySelectorAll('.skill-chip')
        gsap.fromTo(
          chips,
          { opacity: 0, y: 16, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power2.out',
            scrollTrigger: { trigger: row, start: 'top 90%', end: 'bottom 10%', ...bidirectional },
          },
        )
      })

      gsap.to('.about-portrait img', {
        y: -28,
        ease: 'none',
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.services-visual', {
        y: -36,
        ease: 'none',
        scrollTrigger: { trigger: '#services', start: 'top bottom', end: 'bottom top', scrub: true },
      })

      gsap.utils.toArray('.stat-number').forEach((el) => {
        const endValue = Number(el.dataset.value || 0)
        const suffix = el.dataset.suffix || ''
        const counter = { value: 0 }
        el.textContent = `0${suffix}`
        gsap.to(counter, {
          value: endValue,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 10%', ...bidirectional },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${suffix}`
          },
        })
      })

      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
      })
    })

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [])
}

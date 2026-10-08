import { useEffect } from 'react';
import { initDotSpotlight } from './dotSpotlight.js';
import signalVideo from './assets/bg-signal-blue.mp4';

export default function usePageEffects() {
  useEffect(() => {
    const cleanupDots = initDotSpotlight();
    const params = new URLSearchParams(window.location.search);
    const mockup = params.get('mockup');
    const bodyClasses = ['mockup-logo-glow', 'mockup-logo-dark-text', 'mockup-navbar-white', 'mockup-navbar-navy', 'on-light'];
    const originalClasses = bodyClasses.map((name) => document.body.classList.contains(name));
    if (mockup === '2' || mockup === '3') document.body.classList.add('mockup-logo-glow');
    if (mockup === '3') document.body.classList.add('mockup-logo-dark-text');
    if (mockup === '4') document.body.classList.add('mockup-navbar-white');
    if (mockup === '5') document.body.classList.add('mockup-navbar-navy');

    const video = document.querySelector('.bg-video');
    const revealVideo = document.querySelector('.video-reveal-media');
    const source = video?.querySelector('source[data-variant]');
    const originalSource = source?.getAttribute('src');
    const originalVariant = source?.dataset.variant;
    if (source && params.get('bg') === 'signal') {
      source.src = signalVideo;
      source.dataset.variant = 'signal';
      video.load();
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reveals = [...document.querySelectorAll('.reveal')];
    const originalReveals = reveals.map((element) => element.classList.contains('is-in'));
    const header = document.querySelector('.header');
    const heroScroll = document.querySelector('.hero-scroll');
    const videoReveal = document.querySelector('.video-reveal');
    const closing = document.querySelector('.closing-track');
    const sequence = document.querySelector('.closing-sequence');
    const footerItems = [...document.querySelectorAll('.footer-rising .footer-col h4, .footer-rising .footer-col li, .footer-rising .footer-legal li, .footer-rising .footer-brand, .footer-rising .footer-partner')];
    const originalProgress = heroScroll?.style.getPropertyValue('--p');
    const originalVideoProgress = videoReveal?.style.getPropertyValue('--video-progress');
    let observer;
    let frame = null;

    function updateScroll() {
      // Read geometry first, then apply all visual updates together.
      const heroBottom = heroScroll?.getBoundingClientRect().bottom ?? 0;
      const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
      const videoTop = videoReveal ? videoReveal.getBoundingClientRect().top + parseFloat(getComputedStyle(videoReveal).paddingTop) : 0;
      const closingTop = closing?.getBoundingClientRect().top ?? 0;
      const closingDistance = closing ? closing.offsetHeight - window.innerHeight : 0;
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const footerTops = footerItems.map((item) => item.getBoundingClientRect().top);
      const progress = motion.matches || !heroScroll ? 0 : (window.innerHeight - heroBottom) / Math.max(window.innerHeight * 0.45, 1);
      heroScroll?.style.setProperty('--p', Math.max(0, Math.min(1, progress)).toFixed(4));
      if (videoReveal) {
        if (motion.matches) {
          videoReveal.style.removeProperty('--video-progress');
        } else {
          const top = videoTop;
          const videoProgress = (window.innerHeight * 0.88 - top) / (window.innerHeight * 0.7);
          videoReveal.style.setProperty('--video-progress', Math.max(0, Math.min(1, videoProgress)).toFixed(4));
        }
      }
      if (closing) {
        const distance = closingDistance;
        const progress = motion.matches ? 1 : Math.max(0, Math.min(1, -closingTop / Math.max(distance * 0.55, 1)));
        closing.style.setProperty('--closing-p', progress.toFixed(4));
        sequence?.style.setProperty('--surface-progress', progress.toFixed(4));
        const lift = motion.matches ? 0 : Math.max(0, Math.min(1, (-closingTop / Math.max(distance, 1) - 0.55) / 0.45));
        closing.style.setProperty('--closing-lift', lift.toFixed(4));
      }
      footerItems.forEach((item, index) => {
        const reveal = motion.matches ? 1 : Math.max(0, Math.min(1, Math.max((window.innerHeight * 0.92 - footerTops[index]) / 140, 1 - remaining / 140)));
        item.style.setProperty('--text-reveal', reveal.toFixed(4));
      });
      document.body.classList.toggle('on-light', heroBottom <= headerBottom);
    }

    function scheduleScroll() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        updateScroll();
      });
    }

    function updateMotion() {
      [video, revealVideo].forEach((media) => {
        if (!media) return;
        if (motion.matches) media.pause();
        else media.play()?.catch(() => {});
      });
      observer?.disconnect();
      if (motion.matches || !('IntersectionObserver' in window)) {
        reveals.forEach((element) => element.classList.add('is-in'));
      } else {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach((element) => {
          if (!element.classList.contains('is-in')) observer.observe(element);
        });
      }
      updateScroll();
    }

    motion.addEventListener('change', updateMotion);
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll);
    updateMotion();

    return () => {
      cleanupDots();
      motion.removeEventListener('change', updateMotion);
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      if (frame !== null) cancelAnimationFrame(frame);
      observer?.disconnect();
      closing?.style.removeProperty('--closing-p');
      closing?.style.removeProperty('--closing-lift');
      sequence?.style.removeProperty('--surface-progress');
      footerItems.forEach((item) => item.style.removeProperty('--text-reveal'));
      video?.pause();
      revealVideo?.pause();
      if (source && params.get('bg') === 'signal') {
        source.setAttribute('src', originalSource);
        source.dataset.variant = originalVariant;
        video.load();
        video.pause();
      }
      reveals.forEach((element, index) => element.classList.toggle('is-in', originalReveals[index]));
      bodyClasses.forEach((name, index) => document.body.classList.toggle(name, originalClasses[index]));
      if (originalProgress) heroScroll?.style.setProperty('--p', originalProgress);
      else heroScroll?.style.removeProperty('--p');
      if (originalVideoProgress) videoReveal?.style.setProperty('--video-progress', originalVideoProgress);
      else videoReveal?.style.removeProperty('--video-progress');
    };
  }, []);
}

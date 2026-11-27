const fs = require('fs');
const path = require('path');

const outPath = path.join(__dirname, '..', 'stride.html');

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Stride: Plant Protein Bars</title>
  <meta name="description" content="Five bold flavours of plant protein bar. Pressed, not baked.">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

  <!-- Google Fonts: Archivo Black, Inter, DM Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

  <!-- Three.js Import Map -->
  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js",
      "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
    }
  }
  </script>

  <style>
    :root {
      --ink: #1c1a1f;
      --cream: #f0e8e0;
      --dark: #191a1e;
      --flav: #ab9ac4;
      --rv: transparent;
      --ease: cubic-bezier(.22, .8, .24, 1);
      --u: min(calc(100vw / 1440), calc(100vh / 900));
      --w: calc(100vw / 1440);
      --n: min(calc(100vw / 1440), 1px);
      --sheet: url("https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png&w=2200&q=85");
      --g: rgba(148, 189, 180, 0.72);
    }

    @media (max-width: 819px) {
      :root {
        --u: min(calc(100vw / 560), calc(100vh / 980));
      }
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      user-select: none;
      -webkit-user-select: none;
    }

    html {
      background: var(--cream);
      color: var(--ink);
      font-family: 'Inter', -apple-system, sans-serif;
      scroll-behavior: auto;
    }

    body {
      overflow-x: hidden;
      width: 100vw;
      min-height: 100vh;
      background: var(--cream);
    }

    body.locked {
      overflow: hidden;
    }

    body.dragging {
      cursor: grabbing !important;
    }

    .disp {
      font-family: 'Archivo Black', sans-serif;
      text-transform: uppercase;
      letter-spacing: -0.01em;
      line-height: 0.92;
    }

    .mono {
      font-family: 'DM Mono', monospace;
    }

    /* WebGL Canvas */
    #gl {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: 2;
      pointer-events: none;
    }

    /* CSS Sprites */
    .spr {
      background-image: var(--sheet);
      background-repeat: no-repeat;
      display: inline-block;
    }

    /* Wrapper crops (pad = 4) */
    .spr-w-0 { background-size: 653.99% 177.36%; background-position: 4.13% 21.27%; }
    .spr-w-1 { background-size: 655.61% 177.36%; background-position: 27.04% 21.27%; }
    .spr-w-2 { background-size: 655.61% 177.36%; background-position: 49.74% 21.27%; }
    .spr-w-3 { background-size: 655.61% 177.36%; background-position: 72.74% 21.27%; }
    .spr-w-4 { background-size: 653.99% 177.36%; background-position: 95.74% 21.27%; }

    /* Ingredient Bits (pad = 0) */
    .spr-bit-0 { background-size: 790.59% 498.36%; background-position: 27.68% 89.71%; }
    .spr-bit-1 { background-size: 960.00% 596.08%; background-position: 4.57% 88.93%; }
    .spr-bit-2 { background-size: 840.00% 533.33%; background-position: 49.62% 89.88%; }
    .spr-bit-3 { background-size: 707.37% 498.36%; background-position: 72.79% 89.30%; }
    .spr-bit-4 { background-size: 1075.20% 515.25%; background-position: 93.52% 89.39%; }

    /* Nav */
    #nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: calc(94 * var(--n));
      padding: 0 calc(37 * var(--n)) 0 calc(42 * var(--n));
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 50;
      color: var(--ink);
      transform: translateY(-110%);
      transition: color 0.4s ease, transform 0.9s cubic-bezier(.22, .9, .24, 1);
    }
    #nav.visible {
      transform: translateY(0);
    }
    #nav.dark {
      color: var(--cream);
    }

    .brand-wrap {
      display: flex;
      align-items: center;
      gap: calc(12 * var(--n));
      text-decoration: none;
      color: inherit;
    }
    .brand-mark {
      width: calc(36 * var(--n));
      height: calc(36 * var(--n));
      border-radius: 50%;
      background: currentColor;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .brand-mark svg {
      width: 60%;
      height: 60%;
      fill: var(--cream);
    }
    #nav.dark .brand-mark svg {
      fill: var(--dark);
    }
    .brand-word {
      font-weight: 800;
      font-size: calc(15.5 * var(--n));
      letter-spacing: 0.06em;
    }

    .nav-pill {
      position: relative;
      background: rgba(255, 255, 255, 0.08);
      border: 1.5px solid rgba(255, 255, 255, 0.3);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-radius: 99px;
      padding: calc(5 * var(--n));
      display: flex;
      align-items: center;
      gap: calc(4 * var(--n));
      transition: background 0.3s ease, border-color 0.3s ease;
    }
    #nav.light .nav-pill {
      background: rgba(255, 255, 255, 0.35);
      border-color: rgba(28, 26, 31, 0.14);
    }
    .nav-indicator {
      position: absolute;
      top: calc(5 * var(--n));
      bottom: calc(5 * var(--n));
      left: 0;
      width: 0;
      background: #ffffff;
      border-radius: 99px;
      transition: left 0.5s var(--ease), width 0.5s var(--ease);
      z-index: 1;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    #nav.light .nav-indicator {
      background: var(--ink);
    }
    .nav-link {
      position: relative;
      z-index: 2;
      padding: calc(8 * var(--n)) calc(18 * var(--n));
      font-size: calc(14.5 * var(--n));
      font-weight: 500;
      color: inherit;
      text-decoration: none;
      border-radius: 99px;
      transition: color 0.3s ease;
    }
    .nav-link.active {
      font-weight: 600;
      color: var(--ink);
    }
    #nav.light .nav-link.active {
      color: var(--cream);
    }

    .nav-right {
      display: flex;
      align-items: center;
      gap: calc(10 * var(--n));
    }
    .chip-off {
      height: calc(37 * var(--n));
      padding: 0 calc(14 * var(--n));
      border: 1.5px solid currentColor;
      border-radius: 99px;
      display: flex;
      align-items: center;
      font-size: calc(11 * var(--n));
      font-weight: 700;
      letter-spacing: 0.05em;
    }
    .chip-basket {
      position: relative;
      width: calc(44 * var(--n));
      height: calc(37 * var(--n));
      border: 1.5px solid currentColor;
      border-radius: 99px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: transparent;
      color: inherit;
      transition: transform 0.3s ease;
    }
    .chip-basket svg {
      width: calc(18 * var(--n));
      height: calc(18 * var(--n));
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
    }
    .basket-badge {
      position: absolute;
      top: -4px;
      right: -4px;
      height: 18px;
      min-width: 18px;
      padding: 0 5px;
      background: var(--ink);
      color: var(--cream);
      border-radius: 99px;
      font-family: 'DM Mono', monospace;
      font-size: 10.5px;
      display: flex;
      align-items: center;
      justify-content: center;
      transform: scale(0);
      transition: transform 0.35s cubic-bezier(.34, 1.56, .64, 1);
    }
    #nav.dark .basket-badge {
      background: var(--cream);
      color: var(--ink);
    }
    .basket-badge.pop {
      transform: scale(1);
    }
    .chip-action {
      height: calc(37 * var(--n));
      padding: 0 calc(20 * var(--n));
      background: var(--ink);
      color: var(--cream);
      border-radius: 99px;
      display: flex;
      align-items: center;
      font-size: calc(14.5 * var(--n));
      font-weight: 600;
      text-decoration: none;
      transition: background 0.3s ease;
    }
    #nav.dark .chip-action {
      background: #8fa8a3;
      color: var(--ink);
    }

    /* Intro Screen */
    #intro {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: #ab9ac4;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.8s ease, visibility 0.8s ease;
    }
    #intro.done {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    #intro video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .skip-btn {
      position: absolute;
      top: calc(28 * var(--u));
      right: calc(36 * var(--u));
      height: 38px;
      padding: 0 18px;
      border-radius: 99px;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: none;
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--ink);
      cursor: pointer;
      z-index: 10;
      transition: transform 0.2s ease, background 0.2s ease;
    }
    .skip-btn:hover {
      transform: scale(1.05);
      background: #ffffff;
    }
    .logo-stamp {
      position: absolute;
      inset: 0;
      background: var(--cream);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: calc(24 * var(--u));
      opacity: 0;
      visibility: hidden;
    }
    .logo-stamp.show {
      opacity: 1;
      visibility: visible;
      animation: popStamp 0.38s ease-out forwards;
    }
    @keyframes popStamp {
      0% { transform: scale(0.72); opacity: 0; }
      70% { transform: scale(1.04); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .stamp-circle {
      width: calc(120 * var(--u));
      height: calc(120 * var(--u));
      border-radius: 50%;
      background: var(--ink);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .stamp-circle svg {
      width: 58%;
      height: 58%;
      fill: var(--cream);
    }
    .stamp-text {
      font-weight: 800;
      font-size: calc(72 * var(--u));
      letter-spacing: 0.06em;
      color: var(--ink);
    }

    /* Section 1: Hero Carousel */
    #flavors {
      position: relative;
      height: 100svh;
      min-height: 300px;
      background: var(--flav);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s ease;
    }

    .reveal {
      position: absolute;
      inset: 0;
      background: var(--rv);
      pointer-events: none;
      z-index: 0;
      clip-path: circle(0 at 50% 50%);
    }

    .rings {
      position: absolute;
      width: calc(2200 * var(--u));
      height: calc(2200 * var(--u));
      top: 41%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.85);
      border-radius: 50%;
      background: repeating-radial-gradient(circle, rgba(255,255,255,.13) 0, rgba(255,255,255,.02) calc(40 * var(--u)), rgba(255,255,255,.13) calc(80 * var(--u)));
      -webkit-mask-image: radial-gradient(circle, #000 0 22%, rgba(0,0,0,.55) 34%, transparent 52%);
      mask-image: radial-gradient(circle, #000 0 22%, rgba(0,0,0,.55) 34%, transparent 52%);
      opacity: 0;
      pointer-events: none;
      z-index: 1;
      transition: opacity 1.1s ease-out, transform 1.1s ease-out;
    }
    .rings.in {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }

    /* Floating bits */
    .bits {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 1;
    }
    .hero-bit {
      position: absolute;
      filter: blur(1.5px);
      opacity: 0;
      transition: opacity 0.9s ease;
    }

    /* Hit area for drag gestures */
    .arc {
      position: absolute;
      inset: 0;
      z-index: 10;
      touch-action: pan-y;
      cursor: grab;
    }

    /* Hero Text & Controls */
    #title {
      position: absolute;
      left: 50%;
      top: calc(50% + 265 * var(--u));
      transform: translateX(-50%);
      font-size: calc(96 * var(--u));
      color: var(--ink);
      z-index: 60;
      white-space: nowrap;
      text-align: center;
      pointer-events: none;
    }
    .word-span {
      display: inline-block;
      white-space: nowrap;
      overflow: hidden;
      margin: 0 calc(12 * var(--u));
    }
    .char-span {
      display: inline-block;
      transition: transform 0.62s cubic-bezier(.22, 1, .36, 1), opacity 0.62s ease;
      will-change: transform, opacity;
    }
    .char-span.out-up {
      transform: translateY(-110%);
      opacity: 0;
      transition: transform 0.3s cubic-bezier(.45, 0, .75, .3), opacity 0.3s ease;
    }
    .char-span.out-down {
      transform: translateY(110%);
      opacity: 0;
      transition: transform 0.3s cubic-bezier(.45, 0, .75, .3), opacity 0.3s ease;
    }
    .char-span.in-down {
      transform: translateY(110%);
      opacity: 0;
    }
    .char-span.in-up {
      transform: translateY(-110%);
      opacity: 0;
    }

    #count {
      position: absolute;
      right: calc(50% - 720 * var(--u) + 28 * var(--u));
      top: calc(50% + 215 * var(--u));
      font-family: 'Archivo Black', sans-serif;
      font-size: calc(200 * var(--u));
      color: transparent;
      -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.9);
      line-height: 0.8;
      z-index: 1;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.6s ease;
    }
    #count.in {
      opacity: 1;
    }

    #play {
      position: absolute;
      left: 50%;
      top: calc(50% + 200 * var(--u));
      transform: translate(-50%, -50%);
      width: calc(52 * var(--u));
      height: calc(52 * var(--u));
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 6px 20px rgba(40, 28, 60, 0.12);
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 60;
      cursor: pointer;
      opacity: 0;
      transition: transform 0.2s ease, opacity 0.6s ease;
    }
    #play.in {
      opacity: 1;
    }
    #play:hover {
      transform: translate(-50%, -50%) scale(1.08);
    }
    #play:active {
      transform: translate(-50%, -50%) scale(0.94);
    }
    #play svg {
      width: calc(18 * var(--u));
      height: calc(18 * var(--u));
      fill: none;
      stroke: var(--ink);
      stroke-width: 1.9;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: transform 0.2s ease;
    }
    #play:hover svg {
      transform: translateX(2px);
    }

    #auto {
      position: absolute;
      right: calc(50% - 720 * var(--u) + 40 * var(--u));
      top: calc(50% + 170 * var(--u));
      display: flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: none;
      cursor: pointer;
      z-index: 60;
      opacity: 0;
      transition: opacity 0.6s ease;
    }
    #auto.in {
      opacity: 1;
    }
    .auto-ring {
      width: 26px;
      height: 26px;
      border: 1.3px solid #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .auto-ring svg {
      width: 10px;
      height: 10px;
      fill: #ffffff;
    }
    .auto-label {
      font-family: 'DM Mono', monospace;
      font-weight: 500;
      font-size: 11px;
      letter-spacing: 0.14em;
      color: #ffffff;
      text-transform: uppercase;
    }

    /* Section 2: Inside */
    #inside {
      position: relative;
      height: 500vh;
      background: var(--flav);
      transition: background 0.3s ease;
    }

    .pin {
      position: sticky;
      top: 0;
      height: 100svh;
      overflow: hidden;
      width: 100vw;
    }

    .in-dark {
      position: absolute;
      inset: 0;
      background: #120d16;
      opacity: 0;
      pointer-events: none;
      z-index: 1;
      transition: opacity 0.1s linear;
    }

    .in-frame-back {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 1440px;
      height: 900px;
      transform-origin: center center;
      z-index: 1;
      pointer-events: none;
    }
    .in-num {
      position: absolute;
      left: 510px;
      top: 240px;
      width: 640px;
      text-align: center;
      font-size: 428px;
      color: transparent;
      -webkit-text-stroke: 1.6px #ffffff;
      line-height: 0.8;
      transition: opacity 0.24s ease, transform 0.24s ease;
    }
    #inBar {
      position: absolute;
      left: 665px;
      top: 110px;
      width: 330px;
      height: 694px;
      visibility: hidden;
    }

    /* Front layer (z 3) */
    #inFront {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100svh;
      z-index: 3;
      pointer-events: none;
      visibility: hidden;
    }

    .in-frame-front {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 1440px;
      height: 900px;
      transform-origin: center center;
      pointer-events: none;
    }

    .in-head {
      position: absolute;
      left: 40px;
      top: 300px;
      width: 580px;
      font-size: 88px;
      line-height: 0.93;
      color: var(--cream);
      transition: opacity 0.24s ease, transform 0.24s ease;
    }

    .in-icons {
      position: absolute;
      left: 1292px;
      top: 310px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      pointer-events: auto;
    }
    .in-icon-btn {
      width: 66px;
      height: 66px;
      border-radius: 50%;
      border: 1.5px solid #ffffff;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #ffffff;
      transition: background 0.3s ease, color 0.3s ease, transform 0.2s ease;
    }
    .in-icon-btn:hover {
      transform: scale(1.08);
    }
    .in-icon-btn.active {
      background: var(--cream);
      color: var(--ink);
    }
    .in-icon-btn svg {
      width: 26px;
      height: 26px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
    }

    .in-cap {
      position: absolute;
      right: 42px;
      top: 596px;
      width: 320px;
      text-align: right;
      font-size: 14px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.92);
      line-height: 1.5;
      transition: opacity 0.24s ease, transform 0.24s ease;
    }

    /* Storm Layer */
    .storm-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 4;
    }
    .storm-piece {
      position: absolute;
      transform-origin: center center;
      will-change: transform, opacity;
      display: none;
    }

    /* Section 3: Shop */
    #shop {
      position: relative;
      background: var(--cream);
      padding: calc(96 * var(--w)) calc(39 * var(--w)) calc(80 * var(--w));
      z-index: 1;
    }
    .shop-header {
      position: relative;
      margin-bottom: calc(24 * var(--w));
    }
    .shop-head {
      font-size: calc(94 * var(--w));
      line-height: 0.86;
      color: var(--ink);
    }
    .shop-head .line-mask {
      overflow: hidden;
      display: block;
    }
    .shop-head .line-in {
      display: block;
      transform: translateY(105%);
      transition: transform 1s var(--ease);
    }
    .shop-head.revealed .line-in {
      transform: translateY(0);
    }
    .shop-head.revealed .line-mask:nth-child(2) .line-in {
      transition-delay: 80ms;
    }

    .shop-cap {
      position: absolute;
      left: calc(1128 * var(--w));
      top: calc(132 * var(--w));
      width: calc(260 * var(--w));
      font-size: calc(15.5 * var(--w));
      line-height: 1.42;
      color: var(--ink);
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 1s ease, transform 1s ease;
    }
    .shop-cap.revealed {
      opacity: 1;
      transform: translateY(0);
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: calc(18 * var(--w));
      perspective: 1200px;
    }
    .shop-card {
      position: relative;
      height: calc(390 * var(--w));
      border-radius: calc(22 * var(--w));
      transform-style: preserve-3d;
      padding: calc(26 * var(--w)) calc(18 * var(--w));
      display: flex;
      flex-direction: column;
      align-items: center;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
      cursor: pointer;
    }
    .shop-card:active {
      transform: scale(0.97);
    }
    .card-name {
      font-size: calc(30.5 * var(--w));
      color: #fbf7f2;
      text-align: center;
      line-height: 0.95;
      z-index: 2;
    }
    .shop-card .pk {
      position: absolute;
      top: calc(104 * var(--w));
      width: calc(121 * var(--w));
      height: calc(255 * var(--w));
      transform: translateZ(30px);
      filter: drop-shadow(0 calc(12 * var(--w)) calc(12 * var(--w)) rgba(0,0,0,0.18));
      transition: transform 0.5s ease;
      pointer-events: none;
    }
    .shop-card.live .pk {
      visibility: hidden !important;
    }
    .btn-add {
      position: absolute;
      right: calc(16 * var(--w));
      bottom: calc(15 * var(--w));
      width: calc(44 * var(--w));
      height: calc(44 * var(--w));
      min-width: 34px;
      min-height: 34px;
      border-radius: 50%;
      background: var(--dark);
      border: 2px solid #ffffff;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transform: translateZ(40px);
      transition: transform 0.2s ease;
      z-index: 10;
    }
    .btn-add:hover {
      transform: translateZ(40px) scale(1.1);
    }
    .btn-add svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }

    /* Section 4: Range (Build 3 pack) */
    #range {
      position: relative;
      background: #191a1e;
      color: var(--cream);
      min-height: 100svh;
      overflow: hidden;
      padding: max(calc(92 * var(--w)), calc((100vh - 540 * var(--w)) / 2)) calc(50 * var(--w)) calc(100 * var(--w));
      z-index: 1;
    }
    .range-head {
      font-size: calc(72.5 * var(--w));
      line-height: 0.93;
      margin-bottom: calc(40 * var(--w));
    }
    .badge-3 {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: calc(74 * var(--w));
      height: calc(72 * var(--w));
      background: var(--cream);
      color: var(--dark);
      border-radius: calc(14 * var(--w));
      font-size: 0.86em;
      vertical-align: middle;
      margin: 0 calc(4 * var(--w));
    }

    .range-glow {
      position: absolute;
      left: calc(740 * var(--w));
      top: calc(max(calc(92 * var(--w)), calc((100vh - 540 * var(--w)) / 2)) - 80 * var(--w));
      width: calc(600 * var(--w));
      height: calc(600 * var(--w));
      border-radius: 50%;
      background: radial-gradient(circle, var(--g) 0, color-mix(in srgb, var(--g) 50%, transparent) 32%, transparent 68%);
      opacity: 0.72;
      pointer-events: none;
      transition: opacity 0.6s ease;
    }

    .range-stage {
      position: relative;
      display: flex;
      gap: calc(40 * var(--w));
      align-items: flex-start;
    }
    .range-left {
      flex: 1;
      max-width: calc(650 * var(--w));
    }
    .range-right {
      position: relative;
      width: calc(600 * var(--w));
      height: calc(400 * var(--w));
    }

    /* 3 Pack Slots */
    .slot-wrap {
      position: absolute;
      width: calc(170 * var(--w));
      height: calc(240 * var(--w));
      border-radius: calc(18 * var(--w));
      display: flex;
      align-items: center;
      justify-content: center;
      transform: translate(-50%, -50%);
    }
    .slot-0 { left: 50.2%; top: 37%; }
    .slot-1 { left: 34.8%; top: 59.3%; }
    .slot-2 { left: 64.8%; top: 59.3%; }

    .slot-empty-btn {
      width: calc(48 * var(--w));
      height: calc(48 * var(--w));
      border-radius: 50%;
      background: var(--dark);
      border: 2px solid var(--cream);
      color: var(--cream);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      cursor: pointer;
    }
    .slot-filled-bar {
      position: absolute;
      width: calc(92 * var(--w));
      height: calc(194 * var(--w));
      filter: drop-shadow(0 calc(14 * var(--w)) calc(14 * var(--w)) rgba(0,0,0,0.35));
      animation: riseBar 0.55s ease forwards;
    }
    @keyframes riseBar {
      0% { transform: translateY(calc(40 * var(--w))) scale(0.8); opacity: 0; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
    }
    .slot-remove-btn {
      position: absolute;
      top: calc(-10 * var(--w));
      right: calc(10 * var(--w));
      width: calc(32 * var(--w));
      height: calc(32 * var(--w));
      border-radius: 50%;
      background: var(--dark);
      border: 1.5px solid var(--cream);
      color: var(--cream);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      font-size: 16px;
    }

    /* Thumbnails */
    .thumbs-row {
      display: flex;
      gap: calc(24 * var(--w));
      margin-top: calc(36 * var(--w));
    }
    .thumb-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      cursor: pointer;
    }
    .thumb-square {
      width: calc(107 * var(--w));
      height: calc(107 * var(--w));
      border-radius: calc(14 * var(--w));
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease;
      position: relative;
    }
    .thumb-item:hover .thumb-square {
      transform: translateY(-4px);
    }
    .thumb-bar {
      width: calc(36 * var(--w));
      height: calc(76 * var(--w));
    }
    .thumb-name {
      font-weight: 800;
      font-size: calc(11 * var(--w));
      text-transform: uppercase;
      letter-spacing: 0.04em;
      text-align: center;
    }
    .thumb-ring {
      width: calc(24 * var(--w));
      height: calc(24 * var(--w));
      border-radius: 50%;
      border: 1.5px solid var(--cream);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: calc(12 * var(--w));
      font-weight: 700;
      background: transparent;
    }
    .thumb-ring.active {
      background: var(--cream);
      color: var(--dark);
    }

    #buy {
      margin-top: calc(36 * var(--w));
      height: calc(54 * var(--w));
      min-height: 44px;
      padding: 0 calc(36 * var(--w));
      border-radius: 99px;
      background: var(--cream);
      color: var(--dark);
      border: none;
      font-weight: 700;
      font-size: calc(16 * var(--w));
      min-font-size: 14px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 12px;
      transition: opacity 0.3s ease, background 0.3s ease, transform 0.2s ease;
    }
    #buy.disabled {
      opacity: 0.38;
      cursor: not-allowed;
    }
    #buy.added {
      background: #8fa8a3 !important;
      color: var(--ink) !important;
      opacity: 1 !important;
    }
    .buy-price {
      font-family: 'DM Mono', monospace;
      font-weight: 500;
      opacity: 0.7;
    }

    /* Fly-to-cart clones */
    .fly-clone {
      position: fixed;
      z-index: 70;
      pointer-events: none;
      filter: drop-shadow(0 10px 14px rgba(0,0,0,0.25));
    }

    /* Responsiveness for phones (< 820px) */
    @media (max-width: 819px) {
      #nav {
        height: 64px;
        padding: 0 16px;
      }
      .chip-off { display: none; }
      .nav-pill {
        position: fixed;
        bottom: calc(14px + env(safe-area-inset-bottom, 0px));
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.55);
        z-index: 50;
      }
      .nav-link {
        height: 34px;
        padding: 6px 14px;
        font-size: 13px;
      }
      #title {
        top: auto;
        bottom: calc(120px + env(safe-area-inset-bottom, 0px));
        font-size: clamp(40px, 12.5vw, 64px);
        white-space: normal;
        width: 90vw;
      }
      #count {
        top: 76px;
        right: 14px;
        font-size: 56px;
      }
      #auto {
        top: 142px;
        right: 16px;
      }
      #play {
        top: auto;
        bottom: calc(230px + env(safe-area-inset-bottom, 0px));
        width: 48px;
        height: 48px;
      }
      .rings {
        width: 1500px;
        height: 1500px;
      }
      .hero-bit:nth-child(2), .hero-bit:nth-child(4), .hero-bit:nth-child(5) {
        display: none;
      }

      /* Section 2 phone frame */
      .in-frame-back, .in-frame-front {
        width: 390px;
        height: 780px;
      }
      .in-head {
        left: 16px;
        top: 84px;
        font-size: 40px;
        width: 350px;
      }
      .in-num {
        left: 0;
        top: 250px;
        width: 390px;
        font-size: 210px;
      }
      #inBar {
        left: 115px;
        top: 200px;
        width: 160px;
        height: 336px;
      }
      .in-icons {
        left: 50%;
        top: auto;
        bottom: 118px;
        transform: translateX(-50%);
        flex-direction: row;
      }
      .in-icon-btn {
        width: 52px;
        height: 52px;
      }
      .in-cap {
        left: 0;
        right: 0;
        top: auto;
        bottom: 80px;
        width: 100%;
        text-align: center;
        font-size: 11.5px;
      }

      /* Shop on mobile */
      #shop {
        padding: 60px 16px 80px;
      }
      .shop-head { font-size: 62px; }
      .shop-cap {
        position: static;
        width: 100%;
        margin-top: 16px;
        font-size: 13.5px;
      }
      .cards-grid {
        display: flex;
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        gap: 16px;
        padding-bottom: 20px;
        scrollbar-width: none;
      }
      .cards-grid::-webkit-scrollbar { display: none; }
      .shop-card {
        flex: 0 0 min(68vw, 300px);
        height: min(108vw, 440px);
        scroll-snap-align: center;
        border-radius: 18px;
      }
      .card-name { font-size: 24px; }
      .shop-card .pk {
        top: 28%;
        width: 31%;
        height: 60%;
      }
      .btn-add {
        width: 44px;
        height: 44px;
      }

      /* Range on mobile */
      #range {
        padding: 60px 16px 120px;
      }
      .range-head { font-size: 44px; }
      .range-stage {
        flex-direction: column;
      }
      .range-glow {
        left: 50%;
        top: 280px;
        transform: translateX(-50%);
        width: min(100%, 360px);
        height: min(100%, 360px);
      }
      .range-right {
        width: 100%;
        height: 320px;
      }
      .slot-wrap {
        width: 90px;
        height: 130px;
      }
      .slot-filled-bar {
        width: 52px;
        height: 110px;
      }
      .thumbs-row {
        gap: 8px;
      }
      .thumb-square {
        width: 18.4vw;
        height: 18.4vw;
      }
      .thumb-bar {
        width: 6vw;
        height: 13vw;
      }
      .thumb-name { font-size: 8px; }
      #buy { width: 100%; justify-content: center; }
    }

    /* Reduced Motion */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation: none !important;
        transition-duration: 0.001s !important;
      }
      #intro { display: none !important; }
      body.locked { overflow: auto !important; }
    }
  </style>
</head>
<body class="locked">

  <!-- Shared 3D WebGL Canvas -->
  <canvas id="gl"></canvas>

  <!-- Fullscreen Intro -->
  <div id="intro">
    <video id="introVideo" playsinline muted preload="auto">
      <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_131908_b6239896-c077-450c-ad91-575153973fcf.mp4" type="video/mp4">
    </video>
    <button class="skip-btn" id="skipIntro">Skip intro</button>
    <div class="logo-stamp" id="logoStamp">
      <div class="stamp-circle">
        <svg viewBox="0 0 24 24"><path d="M14 6l-4.5 9h3l-2.5 5 8-11h-4l3-3z"/></svg>
      </div>
      <div class="stamp-text">STRIDE</div>
    </div>
  </div>

  <!-- Fixed Nav -->
  <nav id="nav">
    <a href="#flavors" class="brand-wrap">
      <div class="brand-mark">
        <svg viewBox="0 0 24 24"><path d="M14 6l-4.5 9h3l-2.5 5 8-11h-4l3-3z"/></svg>
      </div>
      <span class="brand-word">STRIDE</span>
    </a>

    <div class="nav-pill" id="navPill">
      <div class="nav-indicator" id="navIndicator"></div>
      <a href="#flavors" class="nav-link active" data-sec="flavors">Flavors</a>
      <a href="#inside" class="nav-link" data-sec="inside">Inside</a>
      <a href="#shop" class="nav-link" data-sec="shop">Shop</a>
      <a href="#range" class="nav-link" data-sec="range">Range</a>
    </div>

    <div class="nav-right">
      <div class="chip-off">% OFF</div>
      <button class="chip-basket" id="basketChip" aria-label="Cart">
        <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/></svg>
        <span class="basket-badge" id="cartCount">0</span>
      </button>
      <a href="#shop" class="chip-action">First dibs</a>
    </div>
  </nav>

  <!-- Section 1: Hero Carousel -->
  <section id="flavors">
    <div class="reveal" id="revealLayer"></div>
    <div class="rings" id="heroRings"></div>
    <div class="bits" id="heroBits"></div>
    <div class="arc" id="heroArc"></div>

    <h1 id="title" class="disp" aria-live="polite">
      <span class="word-span"><span class="char-span">B</span><span class="char-span">E</span><span class="char-span">R</span><span class="char-span">R</span><span class="char-span">Y</span></span>
      <span class="word-span"><span class="char-span">O</span><span class="char-span">A</span><span class="char-span">T</span></span>
    </h1>

    <div id="count">02</div>

    <button id="play" aria-label="Next flavour">
      <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </button>

    <button id="auto" aria-pressed="true" aria-label="Toggle autoplay">
      <div class="auto-ring">
        <svg id="autoIcon" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
      </div>
      <span class="auto-label">AUTOPLAY</span>
    </button>
  </section>

  <!-- Section 2: Inside (Pinned 500vh) -->
  <section id="inside">
    <div class="pin" id="insidePin">
      <div class="in-dark" id="inDark"></div>
      <div class="in-frame-back" id="inFrameBack">
        <div class="in-num disp" id="inNum">01</div>
        <div id="inBar"></div>
      </div>
    </div>
  </section>

  <!-- Section 2 Front Layer (Fixed z 3) -->
  <div id="inFront">
    <div class="in-frame-front" id="inFrameFront">
      <h2 class="in-head disp" id="inHead">REAL FOOD,<br>FIRST</h2>
      <div class="in-icons">
        <button class="in-icon-btn active" data-step="0" aria-label="Step 1"><svg viewBox="0 0 24 24"><path d="M12 2L9 9l-7 3 7 3 3 7 3-7 7-3-7-3z"/></svg></button>
        <button class="in-icon-btn" data-step="1" aria-label="Step 2"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/></svg></button>
        <button class="in-icon-btn" data-step="2" aria-label="Step 3"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></button>
        <button class="in-icon-btn" data-step="3" aria-label="Step 4"><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></button>
      </div>
      <div class="in-cap mono" id="inCap">OATS, NUTS, FRUIT.<br>NOTHING YOU CAN'T SAY.</div>
    </div>
    <div class="storm-layer" id="stormLayer"></div>
  </div>

  <!-- Section 3: Shop -->
  <section id="shop">
    <div class="shop-header">
      <h2 class="shop-head disp" id="shopHead">
        <span class="line-mask"><span class="line-in">GRAB</span></span>
        <span class="line-mask"><span class="line-in">A BAG</span></span>
      </h2>
      <div class="shop-cap mono" id="shopCap">Five bold flavours. Same<br>real ingredients. Pick your<br>favourite (or try them all).</div>
    </div>

    <div class="cards-grid" id="cardsGrid">
      <!-- Card 0 -->
      <div class="shop-card" data-idx="0" style="background: #b79474;">
        <div class="card-name disp">PEANUT<br>COCOA</div>
        <div class="pk spr spr-w-0"></div>
        <button class="btn-add" data-flav="0" aria-label="Add a bag of Peanut Cocoa to the cart">
          <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>
      <!-- Card 1 -->
      <div class="shop-card live" data-idx="1" style="background: #ab9ac4;">
        <div class="card-name disp">BERRY<br>OAT</div>
        <div class="pk spr spr-w-1"></div>
        <button class="btn-add" data-flav="1" aria-label="Add a bag of Berry Oat to the cart">
          <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>
      <!-- Card 2 -->
      <div class="shop-card" data-idx="2" style="background: #d1ad6c;">
        <div class="card-name disp">SALTED<br>CARAMEL</div>
        <div class="pk spr spr-w-2"></div>
        <button class="btn-add" data-flav="2" aria-label="Add a bag of Salted Caramel to the cart">
          <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>
      <!-- Card 3 -->
      <div class="shop-card" data-idx="3" style="background: #94bdb4;">
        <div class="card-name disp">MINT<br>CHIP</div>
        <div class="pk spr spr-w-3"></div>
        <button class="btn-add" data-flav="3" aria-label="Add a bag of Mint Chip to the cart">
          <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>
      <!-- Card 4 -->
      <div class="shop-card" data-idx="4" style="background: #d396a7;">
        <div class="card-name disp">STRAW-<br>BERRY</div>
        <div class="pk spr spr-w-4"></div>
        <button class="btn-add" data-flav="4" aria-label="Add a bag of Strawberry to the cart">
          <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>
    </div>
  </section>

  <!-- Section 4: Range -->
  <section id="range">
    <div class="range-glow" id="rangeGlow"></div>

    <div class="range-stage">
      <div class="range-left">
        <h2 class="range-head disp">BUILD YOUR<br><span class="badge-3 disp">3</span> PACK &amp;<br>SAVE $1.49</h2>

        <div class="thumbs-row" id="thumbsRow">
          <!-- 5 Flavour Thumbnails -->
          <div class="thumb-item" data-idx="0">
            <div class="thumb-square" style="background: #b79474;">
              <div class="thumb-bar spr spr-w-0"></div>
            </div>
            <span class="thumb-name">PEANUT</span>
            <div class="thumb-ring" id="tRing0"></div>
          </div>
          <div class="thumb-item" data-idx="1">
            <div class="thumb-square" style="background: #ab9ac4;">
              <div class="thumb-bar spr spr-w-1"></div>
            </div>
            <span class="thumb-name">BERRY</span>
            <div class="thumb-ring" id="tRing1"></div>
          </div>
          <div class="thumb-item" data-idx="2">
            <div class="thumb-square" style="background: #d1ad6c;">
              <div class="thumb-bar spr spr-w-2"></div>
            </div>
            <span class="thumb-name">CARAMEL</span>
            <div class="thumb-ring" id="tRing2"></div>
          </div>
          <div class="thumb-item" data-idx="3">
            <div class="thumb-square" style="background: #94bdb4;">
              <div class="thumb-bar spr spr-w-3"></div>
            </div>
            <span class="thumb-name">MINT</span>
            <div class="thumb-ring" id="tRing3"></div>
          </div>
          <div class="thumb-item" data-idx="4">
            <div class="thumb-square" style="background: #d396a7;">
              <div class="thumb-bar spr spr-w-4"></div>
            </div>
            <span class="thumb-name">STRAW</span>
            <div class="thumb-ring" id="tRing4"></div>
          </div>
        </div>

        <button id="buy" class="disabled">
          <span id="buyLabel">Pick 3 more</span>
          <span class="buy-price">$7.48</span>
        </button>
      </div>

      <div class="range-right" id="packStage">
        <!-- 3 Slots -->
        <div class="slot-wrap slot-0" id="slot0">
          <button class="slot-empty-btn">+</button>
        </div>
        <div class="slot-wrap slot-1" id="slot1">
          <button class="slot-empty-btn">+</button>
        </div>
        <div class="slot-wrap slot-2" id="slot2">
          <button class="slot-empty-btn">+</button>
        </div>
      </div>
    </div>
  </section>

  <!-- Main JavaScript App (ES Module) -->
  <script type="module">
    import * as THREE from 'three';
    import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

    /* ========================================================
       CONSTANTS, CROPS & FLAVOUR DATA
       ======================================================== */
    const SHEET_URL = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png&w=2200&q=85";

    const FLAVOURS = [
      { id: 0, name: "PEANUT COCOA", color: "#b79474", bit: 1, crop: [98, 145, 403, 849], ingredients: "Peanuts, oats, dates, cocoa, pea protein, sea salt." },
      { id: 1, name: "BERRY OAT", color: "#ab9ac4", bit: 0, crop: [620, 145, 402, 849], ingredients: "Oats, blueberries, raspberries, dates, pea protein, almonds." },
      { id: 2, name: "SALTED CARAMEL", color: "#d1ad6c", bit: 2, crop: [1137, 145, 402, 849], ingredients: "Dates, cashews, oats, pea protein, sea salt, vanilla." },
      { id: 3, name: "MINT CHIP", color: "#94bdb4", bit: 3, crop: [1661, 145, 402, 849], ingredients: "Oats, dark chocolate, almonds, pea protein, peppermint oil." },
      { id: 4, name: "STRAWBERRY", color: "#d396a7", bit: 4, crop: [2184, 145, 403, 849], ingredients: "Oats, strawberries, dates, cashews, pea protein, lemon." }
    ];

    const BITS = [
      { id: 0, crop: [650, 1090, 340, 305], name: "blueberries and raspberry" },
      { id: 1, crop: [110, 1125, 280, 255], name: "chocolate chunks and peanuts" },
      { id: 2, crop: [1175, 1110, 320, 285], name: "salted caramel cube" },
      { id: 3, crop: [1680, 1085, 380, 305], name: "mint leaves and dark chocolate" },
      { id: 4, crop: [2280, 1095, 250, 295], name: "half strawberry" }
    ];

    const HERO_BITS_CONFIG = [
      { x: 0.12, y: 0.20, uSize: 120, rot: -18, bit: 0 },
      { x: 0.86, y: 0.18, uSize: 96, rot: 22, bit: 2 },
      { x: 0.07, y: 0.74, uSize: 84, rot: 12, bit: 3 },
      { x: 0.655, y: 0.15, uSize: 78, rot: -10, bit: 4 },
      { x: 0.205, y: 0.885, uSize: 70, rot: 30, bit: 1 }
    ];

    const BH = (849 + 8) / (403 + 8); // ≈ 2.085

    /* Arc slot geometry offsets */
    const ARC_SLOTS = [
      { k: 0, dx: 0, dy: 0, h: 430, rz: 0, ry: 0 },
      { k: 1, dx: 245, dy: 24, h: 330, rz: 4, ry: 16 },
      { k: 2, dx: 452, dy: 44, h: 312, rz: 8, ry: 26 },
      { k: 3, dx: 660, dy: 80, h: 296, rz: 12, ry: 34 },
      { k: 4, dx: 860, dy: 118, h: 280, rz: 15, ry: 40 }
    ];

    /* Section 2 Step definitions */
    const STEPS = [
      { num: "01", head: "REAL FOOD,<br>FIRST", cap: "OATS, NUTS, FRUIT.<br>NOTHING YOU CAN'T SAY.", ry: 0 },
      { num: "02", head: "PRESSED,<br>NOT BAKED", cap: "REAL INGREDIENTS.<br>CLEAN ENERGY.", ry: 180 },
      { num: "03", head: "WRAPPED<br>SAME DAY", cap: "COLD-PRESSED AT DAWN.<br>SEALED BY NOON.", ry: 360 },
      { num: "04", head: "", cap: "12G PLANT PROTEIN.<br>NO CRASH.", ry: 720 }
    ];

    /* ========================================================
       STATE MACHINE
       ======================================================== */
    let activeFlavour = 1; // Berry Oat default
    let targetBar = 1;
    let pos = -2.6; // Sweeps in to 1 during entrance
    let isIntroDone = false;
    let autoplayEnabled = true;
    let autoplayTimer = null;
    let lastInteraction = Date.now();
    let cartTotal = 0;
    let packSlots = [null, null, null];
    let packTouched = false;

    // Viewport sizes
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let u = Math.min(vw / 1440, vh / 900);
    let isPhone = vw < 820;

    // Scroll state & Smooth scroll
    let currentScrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let isSmoothScrolling = false;

    // Section 2 flip animation state
    let curStep = 0;
    let flipTargetAngle = 0;
    let flipStartAngle = 0;
    let flipStartTime = 0;
    let flipDuration = 720;
    let currentFlipAngle = 0;

    // Flavour slide tween state
    let slideStartPos = 0;
    let slideTargetPos = 1;
    let slideStartTime = 0;
    let slideDuration = 650;
    let isSliding = false;
    let revealTriggered = false;

    // 3D Card tilt state
    let cardTilt = { x: 0, y: 0 };

    /* ========================================================
       THREE.JS SETUP & GEOMETRY
       ======================================================== */
    const canvas = document.getElementById('gl');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(isPhone ? 1.75 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(vw, vh);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envMap = pmremGenerator.fromScene(roomEnv, 0.04).texture;

    const scene = new THREE.Scene();
    scene.environment = envMap;

    let D = Math.max(1000, Math.min(2200, 1500 * Math.min(vw / 1440, vh / 900)));
    const camera = new THREE.PerspectiveCamera(2 * Math.atan((vh / 2) / D) * 180 / Math.PI, vw / vh, 10, 4 * D);
    camera.position.set(0, 0, D);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(-0.6, 0.9, 1.4);
    scene.add(dirLight);

    /* Build 3D Bar Wrapper Pillow Geometry */
    function createBarGeometry() {
      const geomFront = new THREE.PlaneGeometry(1, BH, 30, 64);
      const geomBack = new THREE.PlaneGeometry(1, BH, 30, 64);

      const posFront = geomFront.attributes.position;
      const uvFront = geomFront.attributes.uv;
      const CR = 0.062;

      for (let i = 0; i < posFront.count; i++) {
        const uVal = uvFront.getX(i);
        const vVal = uvFront.getY(i);
        const ex = Math.abs(2 * uVal - 1);
        const ev = Math.min(vVal, 1 - vVal);

        let z = 0;
        if (ev < CR) {
          z = 0.006 + 0.006 * Math.abs(Math.sin(uVal * Math.PI * 34));
        } else {
          const across = Math.pow(Math.max(0, 1 - Math.pow(ex, 2.6)), 0.62);
          const along = Math.pow(Math.min(1, Math.max(0, (ev - CR) / 0.11)), 0.7);
          z = 0.012 + 0.118 * across * along + 0.004 * Math.sin(23 * uVal + 31 * vVal) * across;
        }
        posFront.setZ(i, z);
      }
      geomFront.computeVertexNormals();

      const posBack = geomBack.attributes.position;
      const uvBack = geomBack.attributes.uv;

      for (let i = 0; i < posBack.count; i++) {
        const uVal = uvBack.getX(i);
        const vVal = uvBack.getY(i);
        const ex = Math.abs(2 * uVal - 1);
        const ev = Math.min(vVal, 1 - vVal);

        let z = 0;
        if (ev < CR) {
          z = 0.006 + 0.006 * Math.abs(Math.sin(uVal * Math.PI * 34));
        } else {
          const across = Math.pow(Math.max(0, 1 - Math.pow(ex, 2.6)), 0.62);
          const along = Math.pow(Math.min(1, Math.max(0, (ev - CR) / 0.11)), 0.7);
          z = 0.012 + 0.118 * across * along + 0.004 * Math.sin(23 * uVal + 31 * vVal) * across;
        }
        posBack.setZ(i, -z);
        // Mirror UV horizontally
        uvBack.setX(i, 1 - uVal);
      }

      // Reverse triangle winding on back
      const index = geomBack.index;
      for (let i = 0; i < index.count; i += 3) {
        const tmp = index.getX(i);
        index.setX(i, index.getX(i + 2));
        index.setX(i + 2, tmp);
      }
      geomBack.computeVertexNormals();

      return { front: geomFront, back: geomBack };
    }

    const barGeometries = createBarGeometry();

    /* Build Contact Shadow Texture & Geometry */
    function createShadowPlane() {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grad.addColorStop(0, 'rgba(30,18,40,0.55)');
      grad.addColorStop(0.5, 'rgba(30,18,40,0.22)');
      grad.addColorStop(1, 'rgba(30,18,40,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      const tex = new THREE.CanvasTexture(c);
      const geom = new THREE.PlaneGeometry(1.25, 1.04 * BH);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.renderOrder = -1;
      return mesh;
    }

    /* ========================================================
       CANVAS TEXTURE BUILDER PER FLAVOUR
       ======================================================== */
    const flavourTextures = []; // { front: CanvasTexture, back: CanvasTexture }

    async function loadSheetAndBuildTextures() {
      // Await fonts
      await Promise.all([
        document.fonts.load("400 16px 'Archivo Black'"),
        document.fonts.load("400 16px 'DM Mono'"),
        document.fonts.load("500 16px 'DM Mono'"),
        document.fonts.load("700 16px 'Inter'")
      ]);

      const sheetImg = new Image();
      sheetImg.crossOrigin = "anonymous";
      sheetImg.src = SHEET_URL;

      await new Promise((resolve, reject) => {
        sheetImg.onload = resolve;
        sheetImg.onerror = () => {
          console.warn("Retrying with raw sheet URL...");
          sheetImg.src = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png";
          sheetImg.onload = resolve;
          sheetImg.onerror = resolve; // fallback
        };
      });

      const scaleFactor = (sheetImg.naturalWidth || 2200) / 2688;

      for (let f = 0; f < 5; f++) {
        const flav = FLAVOURS[f];
        const [x, y, w, h] = flav.crop;

        // Front Texture
        const pad = 4;
        const tw = Math.round((w + pad * 2) * 1.5 * 0.75);
        const th = Math.round(tw * BH);

        const canvasFront = document.createElement('canvas');
        canvasFront.width = tw;
        canvasFront.height = th;
        const ctxF = canvasFront.getContext('2d');

        const sx = (x - pad) * scaleFactor;
        const sy = (y - pad) * scaleFactor;
        const sw = (w + pad * 2) * scaleFactor;
        const sh = (h + pad * 2) * scaleFactor;

        ctxF.drawImage(sheetImg, sx, sy, sw, sh, 0, 0, tw, th);

        const texFront = new THREE.CanvasTexture(canvasFront);
        texFront.colorSpace = THREE.SRGBColorSpace;
        texFront.anisotropy = 8;

        // Back Texture (Procedural Nutrition & Details)
        const canvasBack = document.createElement('canvas');
        canvasBack.width = tw;
        canvasBack.height = th;
        const ctxB = canvasBack.getContext('2d');

        // 1. Mirrored crop for alpha outline and crimp shading
        ctxB.save();
        ctxB.translate(tw, 0);
        ctxB.scale(-1, 1);
        ctxB.drawImage(sheetImg, sx, sy, sw, sh, 0, 0, tw, th);
        ctxB.restore();

        // 2. Fill body and seals
        ctxB.globalCompositeOperation = 'source-atop';
        ctxB.fillStyle = flav.color;
        ctxB.globalAlpha = 0.9;
        ctxB.fillRect(0, th * 0.075, tw, th * 0.85);

        ctxB.globalAlpha = 0.35;
        ctxB.fillRect(0, 0, tw, th * 0.075);
        ctxB.fillRect(0, th * 0.925, tw, th * 0.075);

        // 3. Sheen gradient
        const sheen = ctxB.createLinearGradient(0, 0, tw, 0);
        sheen.addColorStop(0, 'rgba(0,0,0,0.10)');
        sheen.addColorStop(0.28, 'rgba(255,255,255,0.14)');
        sheen.addColorStop(0.5, 'transparent');
        sheen.addColorStop(0.8, 'rgba(0,0,0,0.04)');
        sheen.addColorStop(1, 'rgba(0,0,0,0.14)');
        ctxB.fillStyle = sheen;
        ctxB.globalAlpha = 1.0;
        ctxB.fillRect(0, th * 0.075, tw, th * 0.85);

        // 4. Texts & Panels
        ctxB.fillStyle = '#1c1a1f';
        ctxB.textAlign = 'center';

        // STRIDE
        ctxB.font = \`\${Math.round(tw * 0.085)}px 'Archivo Black'\`;
        ctxB.fillText("STRIDE", tw / 2, th * 0.15);

        // FLAVOUR · 50 G
        ctxB.font = \`500 \${Math.round(tw * 0.042)}px 'DM Mono'\`;
        ctxB.fillText(\`\${flav.name} · 50 G\`, tw / 2, th * 0.185);

        // Nutrition Panel (White rounded rectangle)
        const nx = tw * 0.15;
        const ny = th * 0.215;
        const nw = tw * 0.70;
        const nh = th * 0.36;
        const nrad = tw * 0.03;

        ctxB.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctxB.beginPath();
        ctxB.roundRect(nx, ny, nw, nh, nrad);
        ctxB.fill();

        // Nutrition content
        ctxB.fillStyle = '#1c1a1f';
        ctxB.textAlign = 'left';
        ctxB.font = \`\${Math.round(tw * 0.058)}px 'Archivo Black'\`;
        ctxB.fillText("NUTRITION", nx + 14, ny + 26);

        ctxB.font = \`400 \${Math.round(tw * 0.032)}px 'DM Mono'\`;
        ctxB.fillText("Serving size 1 bar (50 g)", nx + 14, ny + 46);

        // Rule
        ctxB.fillRect(nx + 14, ny + 54, nw - 28, 2);

        // Nutrition Rows
        const rows = [
          ["Calories", "210"],
          ["Protein", "12 g"],
          ["Total fat", "9 g"],
          ["Carbohydrate", "22 g"],
          ["Fibre", "6 g"],
          ["Sugars", "8 g"],
          ["Salt", "0.2 g"]
        ];

        let rowY = ny + 74;
        rows.forEach(([k, v], rIdx) => {
          ctxB.font = (rIdx < 2 ? '500 ' : '400 ') + Math.round(tw * 0.032) + "px 'DM Mono'";
          ctxB.textAlign = 'left';
          ctxB.fillText(k, nx + 14, rowY);
          ctxB.textAlign = 'right';
          ctxB.fillText(v, nx + nw - 14, rowY);

          ctxB.fillStyle = 'rgba(0,0,0,0.1)';
          ctxB.fillRect(nx + 14, rowY + 5, nw - 28, 1);
          ctxB.fillStyle = '#1c1a1f';
          rowY += th * 0.034;
        });

        // Ingredients
        ctxB.textAlign = 'center';
        ctxB.font = \`500 \${Math.round(tw * 0.038)}px 'DM Mono'\`;
        ctxB.fillText("INGREDIENTS", tw / 2, th * 0.62);

        ctxB.font = \`400 \${Math.round(tw * 0.034)}px 'DM Mono'\`;
        ctxB.fillText(flav.ingredients, tw / 2, th * 0.66, tw * 0.7);

        // Barcode card
        const bcY = th * 0.735;
        ctxB.fillStyle = '#ffffff';
        ctxB.beginPath();
        ctxB.roundRect(tw * 0.25, bcY, tw * 0.5, th * 0.09, 6);
        ctxB.fill();

        // Barcode lines
        ctxB.fillStyle = '#1c1a1f';
        let barX = tw * 0.28;
        const widths = [2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2];
        for (let b = 0; b < widths.length; b++) {
          ctxB.fillRect(barX, bcY + 6, widths[b], th * 0.055);
          barX += widths[b] + 3;
        }
        ctxB.font = \`400 \${Math.round(tw * 0.024)}px 'DM Mono'\`;
        ctxB.fillText("8 50012 34567 8", tw / 2, bcY + th * 0.08);

        // Pressed, not baked
        ctxB.font = \`500 \${Math.round(tw * 0.036)}px 'DM Mono'\`;
        ctxB.fillText("PRESSED, NOT BAKED", tw / 2, th * 0.885);

        const texBack = new THREE.CanvasTexture(canvasBack);
        texBack.colorSpace = THREE.SRGBColorSpace;
        texBack.anisotropy = 8;

        flavourTextures.push({ front: texFront, back: texBack });
      }

      console.log("All 5 Flavour textures built successfully!");
      updateMaterials();
    }

    /* ========================================================
       BAR POOL & TRAVELLER
       ======================================================== */
    const pool = []; // 11 bars for the hero carousel
    let travellerGroup = null; // The travelling bar

    function createBarInstance() {
      const group = new THREE.Group();

      const matFront = new THREE.MeshPhysicalMaterial({
        roughness: 0.45,
        metalness: 0,
        clearcoat: 0.5,
        clearcoatRoughness: 0.32,
        envMapIntensity: 0.42,
        transparent: true,
        alphaTest: 0.5
      });

      const matBack = new THREE.MeshPhysicalMaterial({
        roughness: 0.45,
        metalness: 0,
        clearcoat: 0.5,
        clearcoatRoughness: 0.32,
        envMapIntensity: 0.42,
        transparent: true,
        alphaTest: 0.5
      });

      const meshFront = new THREE.Mesh(barGeometries.front, matFront);
      const meshBack = new THREE.Mesh(barGeometries.back, matBack);
      const shadow = createShadowPlane();

      group.add(meshFront);
      group.add(meshBack);
      group.add(shadow);

      group.userData = { matFront, matBack, shadow, activeFlavId: -1 };
      scene.add(group);
      return group;
    }

    // Build pool & traveller
    for (let i = 0; i < 11; i++) {
      pool.push(createBarInstance());
    }
    travellerGroup = createBarInstance();

    function updateMaterials() {
      if (flavourTextures.length === 0) return;
      // Set traveller initial maps
      setBarFlavour(travellerGroup, activeFlavour);
    }

    function setBarFlavour(group, flavourIdx) {
      if (flavourTextures.length === 0) return;
      const f = (flavourIdx % 5 + 5) % 5;
      if (group.userData.activeFlavId === f) return;
      group.userData.matFront.map = flavourTextures[f].front;
      group.userData.matBack.map = flavourTextures[f].back;
      group.userData.matFront.needsUpdate = true;
      group.userData.matBack.needsUpdate = true;
      group.userData.activeFlavId = f;
    }

    /* Transform state to bar */
    function applyStateToBar(group, state) {
      if (state.op <= 0.01) {
        group.visible = false;
        return;
      }
      group.visible = true;

      // Group position: screen to world
      group.position.set(state.x - vw / 2, vh / 2 - state.y, state.z || 0);

      // Scale
      const sx = (state.sx || 1) * (state.h / BH);
      const sy = (state.sy || 1) * (state.h / BH);
      const sz = (state.h / BH);
      group.scale.set(sx, sy, sz);

      // Rotation ZYX order: (rx, ry, -rz)
      group.rotation.order = 'ZYX';
      const rxRad = (state.rx || 0) * Math.PI / 180;
      const ryRad = (state.ry || 0) * Math.PI / 180;
      const rzRad = -(state.rz || 0) * Math.PI / 180;
      group.rotation.set(rxRad, ryRad, rzRad);

      // Opacity
      group.userData.matFront.opacity = state.op;
      group.userData.matBack.opacity = state.op;

      // Shadow positioning
      const shadow = group.userData.shadow;
      if (shadow) {
        shadow.position.set(0, -0.05 * BH, -0.32 * BH);
        shadow.rotation.z = 0;
        const ryAngle = (state.ry || 0) * Math.PI / 180;
        shadow.scale.x = Math.max(0.3, Math.abs(Math.cos(ryAngle)));
        shadow.material.opacity = 0.5 * state.op * (state.shadow !== undefined ? state.shadow : 1);
      }
    }

    /* ========================================================
       ARC POSITION INTERPOLATION (HERO)
       ======================================================== */
    function getArcSlotState(k, heroHeight) {
      const absK = Math.min(4, Math.abs(k));
      const sign = k < 0 ? -1 : 1;

      const idx = Math.floor(absK);
      const frac = absK - idx;
      const s0 = ARC_SLOTS[idx];
      const s1 = ARC_SLOTS[Math.min(4, idx + 1)];

      const dx = (s0.dx + (s1.dx - s0.dx) * frac) * sign;
      const dy = s0.dy + (s1.dy - s0.dy) * frac;
      const h = s0.h + (s1.h - s0.h) * frac;
      const rz = (s0.rz + (s1.rz - s0.rz) * frac) * sign;
      const ry = (s0.ry + (s1.ry - s0.ry) * frac) * sign;

      // Center
      const cx = vw / 2;
      const cy = isPhone ? heroHeight * 0.40 : heroHeight / 2 - 78 * u;
      const xSpread = isPhone ? 1.02 : 1;

      const x = cx + dx * u * xSpread;
      const y = cy + dy * u;
      const barH = h * u;
      const z = -absK * 34 * u;

      // Opacity fade beyond |k| = 3.3 to 3.9
      let op = 1;
      if (absK > 3.3) {
        op = Math.max(0, 1 - (absK - 3.3) / (3.9 - 3.3));
      }

      return { x, y, h: barH, rz, ry, rx: 0, z, op, sx: 1, sy: 1, shadow: 1 };
    }

    /* ========================================================
       STORM SPRITES SETUP (SECTION 2)
       ======================================================== */
    const stormLayer = document.getElementById('stormLayer');
    const stormPieces = [];

    for (let i = 0; i < 20; i++) {
      const el = document.createElement('div');
      el.className = 'storm-piece spr';
      stormLayer.appendChild(el);

      const angle = (i / 20) * Math.PI * 2 + (Math.sin(i * 99) * 0.4);
      const phase = (i / 20) + (Math.sin(i * 33) * 0.03);
      const spin = (i % 2 === 0 ? 1 : -1) * 360;
      const sizeFactor = 0.7 + (Math.abs(Math.sin(i * 123)) * 0.7);

      stormPieces.push({ el, angle, phase, spin, sizeFactor, index: i });
    }

    function updateStorm(q) {
      if (q <= 0 || q >= 1) {
        stormPieces.forEach(p => p.el.style.display = 'none');
        return;
      }

      const R = 0.55 * Math.hypot(vw, vh);
      const baseSize = 0.085 * Math.min(vw, vh);
      const cx = vw / 2;
      const cy = vh / 2;

      stormPieces.forEach(p => {
        const s = Math.min(1, Math.max(0, (q - 0.45 * p.phase) / 0.55));
        if (s <= 0 || s >= 1) {
          p.el.style.display = 'none';
          return;
        }

        p.el.style.display = 'block';

        // 70% selected flavour ingredient bit; rest random
        const bitIdx = (p.index % 10 < 7) ? FLAVOURS[activeFlavour].bit : (p.index % 5);
        p.el.className = \`storm-piece spr spr-bit-\${bitIdx}\`;

        const radius = (0.06 + Math.pow(s, 1.5) * 0.95) * R;
        const px = cx + Math.cos(p.angle) * radius;
        const py = cy + Math.sin(p.angle) * radius * 0.8;

        const scale = (0.2 + 1.7 * s) * p.sizeFactor;
        const sz = baseSize * scale;
        const rot = p.spin * s;
        const op = Math.sin(Math.PI * s) * Math.min(1, 5 * q) * Math.min(1, 6 * (1 - q));

        p.el.style.width = \`\${sz}px\`;
        p.el.style.height = \`\${sz}px\`;
        p.el.style.left = \`\${px - sz / 2}px\`;
        p.el.style.top = \`\${py - sz / 2}px\`;
        p.el.style.transform = \`rotate(\${rot}deg)\`;
        p.el.style.opacity = op;
      });
    }

    /* ========================================================
       INTRO ANIMATION & HERO ENTRANCE
       ======================================================== */
    const introEl = document.getElementById('intro');
    const introVideo = document.getElementById('introVideo');
    const skipBtn = document.getElementById('skipIntro');
    const logoStamp = document.getElementById('logoStamp');

    function startIntro() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finishIntro();
        return;
      }

      if (introVideo.readyState >= 3) {
        introVideo.currentTime = 0.55;
        introVideo.play().catch(() => {});
      } else {
        introVideo.addEventListener('canplay', () => {
          introVideo.currentTime = 0.55;
          introVideo.play().catch(() => {});
        }, { once: true });
      }

      // Check time to show stamp at 4.6s
      const timeCheck = setInterval(() => {
        if (introVideo.currentTime >= 4.6 || introVideo.ended) {
          clearInterval(timeCheck);
          showLogoStamp();
        }
      }, 50);

      // Failsafe
      setTimeout(() => {
        if (!isIntroDone) showLogoStamp();
      }, 5000);

      setTimeout(() => {
        if (!isIntroDone) finishIntro();
      }, 9000);
    }

    function showLogoStamp() {
      introVideo.pause();
      logoStamp.classList.add('show');
      setTimeout(() => {
        finishIntro();
      }, 1030); // 380ms pop + 650ms hold
    }

    function finishIntro() {
      if (isIntroDone) return;
      isIntroDone = true;
      introEl.classList.add('done');
      document.body.classList.remove('locked');

      // Entrance animation
      document.getElementById('nav').classList.add('visible');
      document.getElementById('heroRings').classList.add('in');

      setTimeout(() => document.getElementById('play').classList.add('in'), 500);
      setTimeout(() => document.getElementById('count').classList.add('in'), 620);
      setTimeout(() => document.getElementById('auto').classList.add('in'), 740);

      // Animate pos from -2.6 to 1 over 1700ms
      startSlideTween(-2.6, 1, 1700);

      // Start floating bits
      initHeroBits();
    }

    skipBtn.addEventListener('click', finishIntro);

    /* ========================================================
       HERO BITS & FLOATING LOGIC
       ======================================================== */
    const heroBitsContainer = document.getElementById('heroBits');

    function initHeroBits() {
      heroBitsContainer.innerHTML = '';
      HERO_BITS_CONFIG.forEach((cfg, i) => {
        const el = document.createElement('div');
        el.className = \`hero-bit spr spr-bit-\${cfg.bit}\`;
        const bitU = isPhone ? cfg.uSize * 1.3 : cfg.uSize;
        const sz = bitU * u;

        el.style.width = \`\${sz}px\`;
        el.style.height = \`\${sz}px\`;
        el.style.left = \`\${cfg.x * 100}%\`;
        el.style.top = \`\${cfg.y * 100}%\`;
        el.style.transform = \`translate(-50%, -50%) rotate(\${cfg.rot}deg)\`;

        heroBitsContainer.appendChild(el);

        // Fade in
        setTimeout(() => {
          el.style.opacity = '0.6';
        }, 300 + 90 * i);
      });
    }

    /* ========================================================
       HERO CAROUSEL INTERACTION & SLIDE TWEEN
       ======================================================== */
    function cubicBezier(p1x, p1y, p2x, p2y, t) {
      // Numerical solver for 1D cubic-bezier
      const cx = 3 * p1x;
      const bx = 3 * (p2x - p1x) - cx;
      const ax = 1 - cx - bx;
      const cy = 3 * p1y;
      const by = 3 * (p2y - p1y) - cy;
      const ay = 1 - cy - by;

      let x = t;
      for (let i = 0; i < 5; i++) {
        const currentX = ((ax * x + bx) * x + cx) * x;
        const dx = (3 * ax * x + 2 * bx) * x + cx;
        if (Math.abs(dx) < 1e-6) break;
        x -= (currentX - t) / dx;
      }
      return ((ay * x + by) * x + cy) * x;
    }

    function glideEase(t) {
      return cubicBezier(0.25, 0.75, 0.2, 1, t);
    }

    function startSlideTween(from, to, duration = 650) {
      slideStartPos = from;
      slideTargetPos = to;
      slideStartTime = performance.now();
      slideDuration = duration;
      isSliding = true;
      revealTriggered = false;
    }

    function goTo(newTarget) {
      targetBar = newTarget;
      const dist = Math.abs(targetBar - pos);
      const dur = Math.max(380, 650 + Math.max(0, dist - 1) * 160);
      startSlideTween(pos, targetBar, dur);

      const newFlav = ((targetBar % 5) + 5) % 5;
      if (newFlav !== activeFlavour) {
        changeFlavour(newFlav, targetBar > pos ? 1 : -1);
      }
    }

    function changeFlavour(newFlavIdx, dir = 1) {
      activeFlavour = newFlavIdx;
      const flav = FLAVOURS[activeFlavour];

      // Update traveller texture
      setBarFlavour(travellerGroup, activeFlavour);

      // Trigger Radial Feathered Circle Reveal
      triggerColourReveal(flav.color);

      // Update Title with letter-rise
      animateTitle(flav.name, dir);

      // Update Counter
      updateCounter(activeFlavour + 1);

      // Update shop live card
      document.querySelectorAll('.shop-card').forEach((card, idx) => {
        if (idx === activeFlavour) card.classList.add('live');
        else card.classList.remove('live');
      });

      // Update Section 2 step 4 headline if currently on step 4
      if (curStep === 3) {
        updateStepContent(3);
      }
    }

    /* Circle Reveal Layer */
    const revealLayer = document.getElementById('revealLayer');
    let revealStartTime = 0;
    let revealActive = false;
    let revealR = 0;

    function triggerColourReveal(newColor) {
      document.documentElement.style.setProperty('--rv', newColor);
      revealStartTime = performance.now();
      revealActive = true;

      const heroEl = document.getElementById('flavors');
      const hHeight = heroEl.offsetHeight;
      const cx = vw / 2;
      const cy = isPhone ? hHeight * 0.40 : hHeight / 2 - 78 * u;
      const maxCornerDist = Math.max(
        Math.hypot(cx, cy),
        Math.hypot(vw - cx, cy),
        Math.hypot(cx, hHeight - cy),
        Math.hypot(vw - cx, hHeight - cy)
      );
      revealR = 1.45 * maxCornerDist;
    }

    function updateColourReveal(now) {
      if (!revealActive) return;
      const elapsed = now - revealStartTime;
      const t = Math.min(1, elapsed / 420);
      const easeT = glideEase(t);

      const r = revealR * easeT;
      const f = Math.max(60, 0.35 * r);
      const heroEl = document.getElementById('flavors');
      const hHeight = heroEl.offsetHeight;
      const cx = vw / 2;
      const cy = isPhone ? hHeight * 0.40 : hHeight / 2 - 78 * u;

      revealLayer.style.webkitMaskImage = \`radial-gradient(circle at \${cx}px \${cy}px, #000 \${Math.max(0, r - f)}px, transparent \${r}px)\`;
      revealLayer.style.maskImage = \`radial-gradient(circle at \${cx}px \${cy}px, #000 \${Math.max(0, r - f)}px, transparent \${r}px)\`;

      if (t >= 1) {
        revealActive = false;
        document.documentElement.style.setProperty('--flav', FLAVOURS[activeFlavour].color);
        document.documentElement.style.setProperty('--rv', 'transparent');
        revealLayer.style.webkitMaskImage = '';
        revealLayer.style.maskImage = '';
      }
    }

    /* Title Letter-Rise Animation */
    const titleEl = document.getElementById('title');

    function animateTitle(newName, dir = 1) {
      const words = newName.split(' ');
      const oldSpans = titleEl.querySelectorAll('.char-span');

      // Animate out
      oldSpans.forEach((s, idx) => {
        setTimeout(() => {
          s.classList.add(dir > 0 ? 'out-up' : 'out-down');
        }, idx * 11);
      });

      setTimeout(() => {
        titleEl.innerHTML = '';
        words.forEach(word => {
          const wSpan = document.createElement('span');
          wSpan.className = 'word-span';
          for (let ch of word) {
            const cSpan = document.createElement('span');
            cSpan.className = \`char-span \${dir > 0 ? 'in-down' : 'in-up'}\`;
            cSpan.textContent = ch;
            wSpan.appendChild(cSpan);
          }
          titleEl.appendChild(wSpan);
        });

        // Trigger entrance
        const newSpans = titleEl.querySelectorAll('.char-span');
        newSpans.forEach((s, idx) => {
          setTimeout(() => {
            s.classList.remove('in-down', 'in-up');
          }, 120 + idx * 22);
        });
      }, 300);
    }

    /* Counter Animation */
    const countEl = document.getElementById('count');
    function updateCounter(num) {
      countEl.style.transition = 'transform 0.22s cubic-bezier(.5,0,.75,0), opacity 0.22s ease';
      countEl.style.transform = 'translateY(-10px)';
      countEl.style.opacity = '0';

      setTimeout(() => {
        countEl.textContent = \`0\${num}\`;
        countEl.style.transform = 'translateY(14px)';
        setTimeout(() => {
          countEl.style.transition = 'transform 0.38s cubic-bezier(.22,1,.36,1), opacity 0.38s ease';
          countEl.style.transform = 'translateY(0)';
          countEl.style.opacity = '1';
        }, 30);
      }, 280);
    }

    /* Controls: Next button & Autoplay */
    const nextBtn = document.getElementById('play');
    nextBtn.addEventListener('click', () => {
      lastInteraction = Date.now();
      goTo(targetBar + 1);
    });

    const autoBtn = document.getElementById('auto');
    autoBtn.addEventListener('click', () => {
      autoplayEnabled = !autoplayEnabled;
      autoBtn.setAttribute('aria-pressed', String(autoplayEnabled));
      document.getElementById('autoIcon').innerHTML = autoplayEnabled
        ? '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>'
        : '<path d="M8 5v14l11-7z"/>';
    });

    window.addEventListener('keydown', (e) => {
      const heroRect = document.getElementById('flavors').getBoundingClientRect();
      if (heroRect.bottom > vh * 0.5) {
        if (e.key === 'ArrowRight') {
          lastInteraction = Date.now();
          goTo(targetBar + 1);
        } else if (e.key === 'ArrowLeft') {
          lastInteraction = Date.now();
          goTo(targetBar - 1);
        }
      }
    });

    /* Pointer drag on .arc */
    const arcEl = document.getElementById('heroArc');
    let isDragging = false;
    let dragStartX = 0;
    let dragStartPos = 0;
    let velocity = 0;
    let lastDragX = 0;
    let lastDragTime = 0;

    arcEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      isDragging = false;
      dragStartX = e.clientX;
      dragStartPos = pos;
      lastDragX = e.clientX;
      lastDragTime = performance.now();
      velocity = 0;
      lastInteraction = Date.now();
      arcEl.setPointerCapture(e.pointerId);
    });

    arcEl.addEventListener('pointermove', (e) => {
      const dx = e.clientX - dragStartX;
      if (!isDragging && Math.abs(dx) > 6) {
        isDragging = true;
        document.body.classList.add('dragging');
        isSliding = false;
      }
      if (isDragging) {
        lastInteraction = Date.now();
        const slotPx = 245 * u * (isPhone ? 1.02 : 1);
        pos = dragStartPos - dx / slotPx;

        const now = performance.now();
        const dt = Math.max(1, now - lastDragTime);
        const curV = (lastDragX - e.clientX) / slotPx / dt;
        velocity = velocity * 0.6 + curV * 0.4;
        lastDragX = e.clientX;
        lastDragTime = now;
      }
    });

    arcEl.addEventListener('pointerup', (e) => {
      if (isDragging) {
        document.body.classList.remove('dragging');
        isDragging = false;
        const flick = Math.max(-2, Math.min(2, velocity * 220));
        goTo(Math.round(pos + flick));
      } else {
        // Tap / Click check
        const rect = arcEl.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const cx = rect.width / 2;
        const kOffset = (clickX - cx) / (245 * u);
        if (Math.abs(kOffset) > 0.4) {
          goTo(targetBar + Math.round(kOffset));
        }
      }
    });

    arcEl.addEventListener('pointercancel', () => {
      if (isDragging) {
        document.body.classList.remove('dragging');
        isDragging = false;
        goTo(Math.round(pos));
      }
    });

    /* ========================================================
       SECTION 2 FLIP ENGINE & FRONT LAYER
       ======================================================== */
    const inFrontEl = document.getElementById('inFront');
    const inHeadEl = document.getElementById('inHead');
    const inNumEl = document.getElementById('inNum');
    const inCapEl = document.getElementById('inCap');
    const inDarkEl = document.getElementById('inDark');
    const insideSec = document.getElementById('inside');

    function updateStepContent(stepIdx) {
      const s = STEPS[stepIdx];
      let headHtml = s.head;
      if (stepIdx === 3) {
        const flavName = FLAVOURS[activeFlavour].name;
        const words = flavName.split(' ');
        headHtml = words.map(w => w.length > 9 ? \`<span style="font-size:0.72em;">\${w}</span>\` : w).join('<br>');
      }

      // Soft Crossfade
      inHeadEl.style.transition = 'transform 0.24s cubic-bezier(.5,0,.75,0), opacity 0.24s ease';
      inNumEl.style.transition = 'transform 0.24s cubic-bezier(.5,0,.75,0), opacity 0.24s ease';
      inCapEl.style.transition = 'transform 0.24s cubic-bezier(.5,0,.75,0), opacity 0.24s ease';

      inHeadEl.style.transform = 'translateY(-10px)';
      inNumEl.style.transform = 'translateY(-10px)';
      inCapEl.style.transform = 'translateY(-10px)';
      inHeadEl.style.opacity = '0';
      inNumEl.style.opacity = '0';
      inCapEl.style.opacity = '0';

      setTimeout(() => {
        inHeadEl.innerHTML = headHtml;
        inNumEl.textContent = s.num;
        inCapEl.innerHTML = s.cap;

        inHeadEl.style.transform = 'translateY(14px)';
        inNumEl.style.transform = 'translateY(14px)';
        inCapEl.style.transform = 'translateY(14px)';

        setTimeout(() => {
          inHeadEl.style.transition = 'transform 0.46s cubic-bezier(.22,1,.36,1), opacity 0.46s ease';
          inNumEl.style.transition = 'transform 0.46s cubic-bezier(.22,1,.36,1), opacity 0.46s ease';
          inCapEl.style.transition = 'transform 0.46s cubic-bezier(.22,1,.36,1), opacity 0.46s ease';

          inHeadEl.style.transform = 'translateY(0)';
          inNumEl.style.transform = 'translateY(0)';
          inCapEl.style.transform = 'translateY(0)';
          inHeadEl.style.opacity = '1';
          inNumEl.style.opacity = '1';
          inCapEl.style.opacity = '1';
        }, 40);
      }, 280);

      // Update Icon buttons
      document.querySelectorAll('.in-icon-btn').forEach((btn, idx) => {
        if (idx === stepIdx) btn.classList.add('active');
        else btn.classList.remove('active');
      });
    }

    function triggerStepFlip(newStep) {
      if (newStep === curStep) return;
      curStep = newStep;
      flipStartAngle = currentFlipAngle;
      flipTargetAngle = STEPS[curStep].ry;
      flipStartTime = performance.now();

      const halfTurns = Math.max(0.4, Math.min(2, Math.abs(flipTargetAngle - flipStartAngle) / 180));
      flipDuration = 720 * halfTurns;

      // Update content at 38% of flip duration
      setTimeout(() => {
        updateStepContent(curStep);
      }, Math.min(flipDuration, 720) * 0.38);
    }

    // Step icon click to smooth scroll
    document.querySelectorAll('.in-icon-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const step = parseInt(btn.dataset.step, 10);
        const secTop = insideSec.offsetTop;
        const secH = insideSec.offsetHeight - vh;
        const targetP = (step * 0.19) + 0.08;
        const targetY = secTop + targetP * secH;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });

    /* ========================================================
       SECTION 3: SHOP INTERACTIONS
       ======================================================== */
    const shopHead = document.getElementById('shopHead');
    const shopCap = document.getElementById('shopCap');
    let shopRevealed = false;

    // Card tilt on pointer move
    document.querySelectorAll('.shop-card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = \`translateY(-8px) rotateX(\${-py * 12}deg) rotateY(\${px * 12}deg)\`;
        card.style.boxShadow = '0 24px 40px -18px rgba(40,30,20,.35)';

        // Pass tilt to 3D bar if on live card
        if (card.classList.contains('live')) {
          cardTilt.x = px;
          cardTilt.y = py;
        }
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
        card.style.boxShadow = '';
        if (card.classList.contains('live')) {
          cardTilt.x = 0;
          cardTilt.y = 0;
        }
      });

      // Squash poke on bar click
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-add')) return;
        const pk = card.querySelector('.pk');
        if (pk) {
          pk.style.transform = 'translateZ(30px) scale(1.06, 0.93)';
          setTimeout(() => {
            pk.style.transform = 'translateZ(30px) scale(0.97, 1.04)';
            setTimeout(() => {
              pk.style.transform = 'translateZ(30px) scale(1, 1)';
            }, 200);
          }, 150);
        }
      });
    });

    // Add button fly-to-cart
    document.querySelectorAll('.btn-add').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const flavId = parseInt(btn.dataset.flav, 10);
        const card = btn.closest('.shop-card');
        const pk = card.querySelector('.pk');
        flyToCart(pk, 1);
      });
    });

    /* ========================================================
       FLY TO CART LOGIC
       ======================================================== */
    const cartCountEl = document.getElementById('cartCount');
    const basketChip = document.getElementById('basketChip');

    function flyToCart(sourceEl, addCount = 1) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cartTotal += addCount;
        updateCartBadge();
        return;
      }

      const sRect = sourceEl.getBoundingClientRect();
      const bRect = basketChip.getBoundingClientRect();

      const clone = document.createElement('div');
      clone.className = sourceEl.className + ' fly-clone';
      clone.style.width = \`\${sRect.width}px\`;
      clone.style.height = \`\${sRect.height}px\`;
      clone.style.left = \`\${sRect.left}px\`;
      clone.style.top = \`\${sRect.top}px\`;
      document.body.appendChild(clone);

      const dx = (bRect.left + bRect.width / 2) - (sRect.left + sRect.width / 2);
      const dy = (bRect.top + bRect.height / 2) - (sRect.top + sRect.height / 2);
      const lift = Math.min(160, 0.35 * Math.abs(dy) + 60);
      const endScale = Math.min(0.2, 30 / sRect.height);

      const startTime = performance.now();
      const dur = 900;

      function animFly(now) {
        const t = Math.min(1, (now - startTime) / dur);
        const easeT = cubicBezier(0.5, 0, 0.2, 1, t);

        if (t < 0.45) {
          const subT = t / 0.45;
          const curX = dx * 0.4 * subT;
          const curY = (dy * 0.4 - lift) * subT;
          const s = 1 - (1 - (0.45 + endScale)) * subT;
          const r = -10 * subT;
          clone.style.transform = \`translate(\${curX}px, \${curY}px) scale(\${s}) rotate(\${r}deg)\`;
        } else {
          const subT = (t - 0.45) / 0.55;
          const startX = dx * 0.4;
          const startY = dy * 0.4 - lift;
          const curX = startX + (dx - startX) * subT;
          const curY = startY + (dy - startY) * subT;
          const s = (0.45 + endScale) + (endScale - (0.45 + endScale)) * subT;
          const r = -10 + (-18 - (-10)) * subT;
          const op = 1 - (1 - 0.15) * subT;
          clone.style.transform = \`translate(\${curX}px, \${curY}px) scale(\${s}) rotate(\${r}deg)\`;
          clone.style.opacity = op;
        }

        if (t < 1) {
          requestAnimationFrame(animFly);
        } else {
          clone.remove();
          bumpBasket();
          cartTotal += addCount;
          updateCartBadge();
        }
      }
      requestAnimationFrame(animFly);
    }

    function bumpBasket() {
      basketChip.style.transform = 'scale(1.18)';
      setTimeout(() => {
        basketChip.style.transform = 'scale(1)';
      }, 320);
    }

    function updateCartBadge() {
      cartCountEl.textContent = cartTotal;
      cartCountEl.classList.add('pop');
    }

    /* ========================================================
       SECTION 4: BUILD YOUR 3 PACK
       ======================================================== */
    const buyBtn = document.getElementById('buy');
    const buyLabel = document.getElementById('buyLabel');
    const rangeGlow = document.getElementById('rangeGlow');

    function updatePackUI() {
      const filledCount = packSlots.filter(x => x !== null).length;

      // Update slots
      for (let s = 0; s < 3; s++) {
        const slotEl = document.getElementById(\`slot\${s}\`);
        slotEl.innerHTML = '';
        if (packSlots[s] !== null) {
          const f = packSlots[s];
          const barDiv = document.createElement('div');
          barDiv.className = \`slot-filled-bar spr spr-w-\${f}\`;
          const rmBtn = document.createElement('button');
          rmBtn.className = 'slot-remove-btn';
          rmBtn.textContent = '×';
          rmBtn.addEventListener('click', () => {
            packSlots[s] = null;
            updatePackUI();
          });
          slotEl.appendChild(barDiv);
          slotEl.appendChild(rmBtn);
        } else {
          const addBtn = document.createElement('button');
          addBtn.className = 'slot-empty-btn';
          addBtn.textContent = '+';
          slotEl.appendChild(addBtn);
        }
      }

      // Update thumbnail check rings
      for (let f = 0; f < 5; f++) {
        const ring = document.getElementById(\`tRing\${f}\`);
        const count = packSlots.filter(x => x === f).length;
        if (count === 1) {
          ring.classList.add('active');
          ring.textContent = '✓';
        } else if (count > 1) {
          ring.classList.add('active');
          ring.textContent = count;
        } else {
          ring.classList.remove('active');
          ring.textContent = '';
        }
      }

      // Update Buy Button
      if (filledCount === 3) {
        buyBtn.classList.remove('disabled');
        buyLabel.textContent = "Add 3-pack to cart";
      } else {
        buyBtn.classList.add('disabled');
        buyLabel.textContent = \`Pick \${3 - filledCount} more\`;
      }
    }

    // Thumbnail click to add
    document.querySelectorAll('.thumb-item').forEach(item => {
      item.addEventListener('click', () => {
        packTouched = true;
        const flavId = parseInt(item.dataset.idx, 10);
        const emptyIdx = packSlots.indexOf(null);
        if (emptyIdx !== -1) {
          packSlots[emptyIdx] = flavId;
          // Pulse glow
          document.documentElement.style.setProperty('--g', FLAVOURS[flavId].color);
          rangeGlow.style.opacity = '1';
          setTimeout(() => rangeGlow.style.opacity = '0.72', 600);
          updatePackUI();
        }
      });
    });

    // Buy Button Click
    buyBtn.addEventListener('click', () => {
      if (packSlots.filter(x => x !== null).length !== 3) return;

      // Fly 3 bars one by one
      for (let s = 0; s < 3; s++) {
        const barEl = document.querySelector(\`#slot\${s} .slot-filled-bar\`);
        if (barEl) {
          setTimeout(() => {
            flyToCart(barEl, 0);
          }, s * 120);
        }
      }

      // Cart count +1 after flight, button feedback
      setTimeout(() => {
        cartTotal += 1;
        updateCartBadge();
        packSlots = [null, null, null];
        updatePackUI();

        buyBtn.classList.add('added');
        buyLabel.textContent = "Added to cart";

        setTimeout(() => {
          buyBtn.classList.remove('added');
          buyLabel.textContent = "Pick 3 more";
        }, 1600);
      }, 500);
    });

    /* Auto-fill pack on first scroll view */
    let rangeFilledOnce = false;
    function checkRangeAutoFill() {
      if (rangeFilledOnce || packTouched) return;
      const rRect = document.getElementById('range').getBoundingClientRect();
      if (rRect.top < vh * 0.7) {
        rangeFilledOnce = true;
        const f0 = activeFlavour;
        const f1 = (activeFlavour + 1) % 5;
        const f2 = (activeFlavour + 2) % 5;

        setTimeout(() => { if (!packTouched) { packSlots[0] = f0; updatePackUI(); } }, 250);
        setTimeout(() => { if (!packTouched) { packSlots[1] = f1; updatePackUI(); } }, 410);
        setTimeout(() => { if (!packTouched) { packSlots[2] = f2; updatePackUI(); } }, 570);
      }
    }

    /* ========================================================
       SMOOTH SCROLL ENGINE & RESIZE
       ======================================================== */
    window.addEventListener('wheel', (e) => {
      if (isPhone || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isIntroDone && !document.body.classList.contains('locked')) {
        e.preventDefault();
        targetScrollY = Math.max(0, Math.min(document.body.scrollHeight - vh, targetScrollY + e.deltaY));
        isSmoothScrolling = true;
      }
    }, { passive: false });

    function updateSmoothScroll(dt) {
      if (!isSmoothScrolling) return;
      const diff = targetScrollY - currentScrollY;
      if (Math.abs(diff) < 0.5) {
        currentScrollY = targetScrollY;
        isSmoothScrolling = false;
      } else {
        currentScrollY += diff * (1 - Math.exp(-dt / 120));
      }
      window.scrollTo(0, currentScrollY);
    }

    window.addEventListener('resize', () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      u = Math.min(vw / 1440, vh / 900);
      isPhone = vw < 820;

      renderer.setSize(vw, vh);
      renderer.setPixelRatio(isPhone ? 1.75 : Math.min(window.devicePixelRatio, 2));

      D = Math.max(1000, Math.min(2200, 1500 * Math.min(vw / 1440, vh / 900)));
      camera.fov = 2 * Math.atan((vh / 2) / D) * 180 / Math.PI;
      camera.aspect = vw / vh;
      camera.position.z = D;
      camera.updateProjectionMatrix();

      // Scale Section 2 frame
      const frameK = isPhone ? Math.min(vw / 390, vh / 780) : Math.min(vw / 1440, vh / 900);
      document.getElementById('inFrameBack').style.transform = \`translate(-50%, -50%) scale(\${frameK})\`;
      document.getElementById('inFrameFront').style.transform = \`translate(-50%, -50%) scale(\${frameK})\`;
    });

    // Trigger initial scaling
    window.dispatchEvent(new Event('resize'));

    /* ========================================================
       NAV & SCROLL TRACKING
       ======================================================== */
    const navPill = document.getElementById('navPill');
    const navIndicator = document.getElementById('navIndicator');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateNav() {
      const scrollY = window.scrollY;
      const sections = ['flavors', 'inside', 'shop', 'range'];
      let activeSec = 'flavors';

      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.35) {
          activeSec = id;
        }
      });

      navLinks.forEach(link => {
        if (link.dataset.sec === activeSec) {
          link.classList.add('active');
          navIndicator.style.left = \`\${link.offsetLeft}px\`;
          navIndicator.style.width = \`\${link.offsetWidth}px\`;
        } else {
          link.classList.remove('active');
        }
      });

      const navEl = document.getElementById('nav');
      if (activeSec === 'shop') {
        navEl.classList.add('light');
        navEl.classList.remove('dark');
      } else if (activeSec === 'range') {
        navEl.classList.add('dark');
        navEl.classList.remove('light');
      } else {
        navEl.classList.remove('light', 'dark');
      }
    }

    /* ========================================================
       MAIN RENDER & ANIMATION LOOP
       ======================================================== */
    let lastTime = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);

      const dt = Math.max(1, now - lastTime);
      lastTime = now;

      // Smooth scroll tick
      updateSmoothScroll(dt);

      // Slide tween tick
      if (isSliding) {
        const elapsed = now - slideStartTime;
        const t = Math.min(1, elapsed / slideDuration);
        const easeT = glideEase(t);
        pos = slideStartPos + (slideTargetPos - slideStartPos) * easeT;

        // At 12% slide: trigger colour reveal if not done
        if (!revealTriggered && t >= 0.12) {
          revealTriggered = true;
          // reveal already called on goTo
        }

        if (t >= 1) {
          isSliding = false;
          pos = slideTargetPos;
        }
      }

      // Autoplay check (every 3200ms of no interaction)
      const heroRect = document.getElementById('flavors').getBoundingClientRect();
      const heroInView = heroRect.bottom > vh * 0.6 && document.visibilityState === 'visible';
      if (autoplayEnabled && heroInView && !isDragging && (now - lastInteraction) > 3200) {
        lastInteraction = now;
        goTo(targetBar + 1);
      }

      // Update radial circle reveal
      updateColourReveal(now);

      // Section 2 scroll mapping & traveller blending
      const insideRect = insideSec.getBoundingClientRect();
      const pinY = insideRect.top > 0 ? insideRect.top : (insideRect.bottom < vh ? insideRect.bottom - vh : 0);

      // Reproduce sticky on fixed front layer
      if (insideRect.bottom > 0 && insideRect.top < vh) {
        inFrontEl.style.visibility = 'visible';
        inFrontEl.style.transform = \`translateY(\${pinY}px)\`;
      } else {
        inFrontEl.style.visibility = 'hidden';
      }

      const secTop = insideRect.top;
      const secH = insideSec.offsetHeight - vh;
      const p = Math.max(0, Math.min(1, -secTop / Math.max(1, secH)));

      // Step & storm mapping
      const stepIdx = Math.floor(Math.min(p, 0.759) / 0.19);
      triggerStepFlip(stepIdx);

      const stormQ = Math.max(0, Math.min(1, (p - 0.76) / 0.24));
      updateStorm(stormQ);

      // Dark overlay & frame fade
      inDarkEl.style.opacity = Math.min(1, 3.5 * stormQ) * 0.42;
      const frontFrameOpacity = 1 - Math.min(1, 4 * stormQ);
      document.getElementById('inFrameFront').style.opacity = frontFrameOpacity;
      inNumEl.style.opacity = frontFrameOpacity;

      // Flip tween
      let flipAngle = currentFlipAngle;
      if (now - flipStartTime < flipDuration) {
        const ft = (now - flipStartTime) / flipDuration;
        const easeFt = -(Math.cos(Math.PI * ft) - 1) / 2;
        flipAngle = flipStartAngle + (flipTargetAngle - flipStartAngle) * easeFt;
      } else {
        flipAngle = flipTargetAngle;
      }
      currentFlipAngle = flipAngle;

      // Storm spin: +720°
      const totalFlipAngle = flipAngle + 720 * stormQ;

      // Section 3 Headline Reveal
      const shopRect = document.getElementById('shop').getBoundingClientRect();
      if (!shopRevealed && shopRect.top < vh * 0.82) {
        shopRevealed = true;
        shopHead.classList.add('revealed');
        shopCap.classList.add('revealed');
      }

      // Section 4 auto-fill
      checkRangeAutoFill();

      // Update Nav highlighting
      updateNav();

      /* ----------------------------------------------------
         CALCULATE ANCHORS A, B, C FOR THE TRAVELLER
         ---------------------------------------------------- */
      const heroHeight = document.getElementById('flavors').offsetHeight;
      const kT = targetBar - pos;
      const stateA = getArcSlotState(kT, heroHeight);

      // Idle float on A
      const bFloat = Math.sin(now / 4600 * 2 * Math.PI + 1.37 * targetBar);
      stateA.y -= (0.5 * bFloat + 0.5) * 9 * u;
      stateA.rz += 0.4 * bFloat;

      // State B (Section 2)
      const inBarBox = document.getElementById('inBar').getBoundingClientRect();
      const bob = Math.sin(now / 2600 * 2 * Math.PI) * 6;
      const stateB = {
        x: inBarBox.left + inBarBox.width / 2,
        y: inBarBox.top + inBarBox.height / 2 + bob,
        h: inBarBox.height,
        rz: 14,
        ry: totalFlipAngle,
        rx: 0,
        z: 0,
        op: 1,
        sx: 1,
        sy: 1,
        shadow: 1
      };

      // State C (Shop Card)
      const liveCard = document.querySelector('.shop-card.live');
      let stateC = { ...stateB };
      if (liveCard) {
        const pkEl = liveCard.querySelector('.pk');
        const pkRect = pkEl.getBoundingClientRect();
        const wholeTurns = Math.round(totalFlipAngle / 360) * 360;
        stateC = {
          x: pkRect.left + pkRect.width / 2,
          y: pkRect.top + pkRect.height / 2,
          h: pkRect.height,
          rz: 0,
          ry: wholeTurns + cardTilt.x * 14,
          rx: -cardTilt.y * 14,
          z: 30,
          op: 1,
          sx: 1,
          sy: 1,
          shadow: 0.7
        };
      }

      // Blending parameters
      const p1 = Math.max(0, Math.min(1, 1 - insideRect.top / vh));
      const p3 = Math.max(0, Math.min(1, (vh - shopRect.top) / (0.7 * vh)));

      function easeInOut(v) {
        return v < 0.5 ? 2 * v * v : -1 + (4 - 2 * v) * v;
      }

      // Interpolate A -> B -> C
      let travellerState = { ...stateA };
      if (p1 > 0 && p3 <= 0) {
        const t1 = easeInOut(p1);
        travellerState = lerpState(stateA, stateB, t1);
      } else if (p3 > 0) {
        const t3 = easeInOut(p3);
        travellerState = lerpState(stateB, stateC, t3);
      }

      // Draw Traveller
      applyStateToBar(travellerGroup, travellerState);

      // Draw Hero Arc Pool Bars (excluding the traveller)
      const jT = Math.round(targetBar);
      const floorPos = Math.floor(pos);
      const otherBarsFade = Math.max(0, 1 - 1.6 * p1);

      let poolIdx = 0;
      for (let j = floorPos - 5; j <= floorPos + 5; j++) {
        if (poolIdx >= pool.length) break;
        const barGroup = pool[poolIdx++];

        if (j === jT) {
          // Already drawn as traveller
          barGroup.visible = false;
          continue;
        }

        const k = j - pos;
        const arcState = getArcSlotState(k, heroHeight);
        const b = Math.sin(now / 4600 * 2 * Math.PI + 1.37 * j);
        arcState.y -= (0.5 * b + 0.5) * 9 * u;
        arcState.rz += 0.4 * b;
        arcState.op *= otherBarsFade;

        setBarFlavour(barGroup, j);
        applyStateToBar(barGroup, arcState);
      }

      // Render Scene
      renderer.render(scene, camera);
    }

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    function lerpState(s1, s2, t) {
      return {
        x: lerp(s1.x, s2.x, t),
        y: lerp(s1.y, s2.y, t),
        h: lerp(s1.h, s2.h, t),
        rz: lerp(s1.rz, s2.rz, t),
        ry: lerp(s1.ry, s2.ry, t),
        rx: lerp(s1.rx, s2.rx, t),
        z: lerp(s1.z, s2.z, t),
        op: lerp(s1.op, s2.op, t),
        sx: lerp(s1.sx || 1, s2.sx || 1, t),
        sy: lerp(s1.sy || 1, s2.sy || 1, t),
        shadow: lerp(s1.shadow || 1, s2.shadow || 1, t)
      };
    }

    /* Start App */
    async function init() {
      await loadSheetAndBuildTextures();
      startIntro();
      requestAnimationFrame(animate);
    }

    init();
  </script>
</body>
</html>
`;

fs.writeFileSync(outPath, htmlContent, 'utf8');
console.log('Successfully wrote stride.html! Total length:', htmlContent.length);

const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Remove "Custom" badge from desktop navbar
const oldDesktopCustom = `<a href="#build-tiffin" class="hover:text-primary transition-colors flex items-center gap-1.5">
          <span>Build Your Own</span>
          <span class="text-[10px] bg-hygiene-gold text-white font-bold px-1.5 py-0.5 rounded">Custom</span>
        </a>`;

const newDesktopCustom = `<a href="#build-tiffin" class="hover:text-primary transition-colors">Build Your Own</a>`;

if (html.includes(oldDesktopCustom)) {
  html = html.replace(oldDesktopCustom, newDesktopCustom);
  console.log('Removed Custom badge from desktop navbar.');
} else {
  // Regex fallback
  html = html.replace(/<a href="#build-tiffin"[^>]*>[\s\S]*?Build Your Own[\s\S]*?Custom[\s\S]*?<\/a>/, newDesktopCustom);
  console.log('Regex applied for desktop Custom badge.');
}

// 2. Remove "Custom" badge from mobile menu
const oldMobileCustom = `<a href="#build-tiffin" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary flex items-center justify-between">
        <span>Build Your Own Tiffin</span>
        <span class="text-[10px] bg-hygiene-gold text-white font-bold px-1.5 py-0.5 rounded">Custom</span>
      </a>`;

const newMobileCustom = `<a href="#build-tiffin" onclick="toggleMobileNav()" class="block py-2 text-sm font-semibold text-on-surface hover:text-primary">Build Your Own Tiffin</a>`;

if (html.includes(oldMobileCustom)) {
  html = html.replace(oldMobileCustom, newMobileCustom);
  console.log('Removed Custom badge from mobile menu.');
}

// 3. Update scroll-padding-top in style
html = html.replace('scroll-padding-top: 76px;', 'scroll-padding-top: 66px;');

// 4. Fix scroll alignment & padding for Section 3 (#build-tiffin)
html = html.replace(
  '<section class="w-full py-16 md:py-24 bg-surface-container-low scroll-mt-28 md:scroll-mt-32" id="build-tiffin">',
  '<section class="w-full pt-5 pb-16 md:pt-7 md:pb-20 bg-surface-container-low" id="build-tiffin">'
);

// Also handle any variations if already edited
html = html.replace(
  'id="build-tiffin" class="w-full py-16 md:py-24 bg-surface-container-low scroll-mt-28 md:scroll-mt-32"',
  'id="build-tiffin" class="w-full pt-5 pb-16 md:pt-7 md:pb-20 bg-surface-container-low"'
);

// 5. Fix Section 2 (#signature-tiffins)
html = html.replace(
  '<section class="w-full py-16 md:py-24 bg-paper-base scroll-mt-28 md:scroll-mt-32" id="signature-tiffins">',
  '<section class="w-full pt-5 pb-16 md:pt-7 md:pb-20 bg-paper-base" id="signature-tiffins">'
);

// 6. Fix Section 4 (#weekly-plans)
html = html.replace(
  '<section class="w-full py-16 md:py-24 bg-surface-container-low scroll-mt-28 md:scroll-mt-32" id="weekly-plans">',
  '<section class="w-full pt-5 pb-16 md:pt-7 md:pb-20 bg-surface-container-low" id="weekly-plans">'
);

// 7. Fix Section 1.5 (#about-tiffin-service)
html = html.replace(
  '<section class="w-full py-12 md:py-16 bg-white border-y border-border-warm scroll-mt-28 md:scroll-mt-32" id="about-tiffin-service">',
  '<section class="w-full pt-5 pb-14 md:pt-7 md:pb-16 bg-white border-y border-border-warm" id="about-tiffin-service">'
);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Successfully updated navbar and section scroll alignment in index.html!');

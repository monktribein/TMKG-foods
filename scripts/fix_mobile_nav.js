const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// 1. Add overflow-x-hidden to body
html = html.replace('class="bg-paper-base font-body-md text-body-md text-on-surface antialiased"', 'class="bg-paper-base font-body-md text-body-md text-on-surface antialiased overflow-x-hidden"');

// 2. Refine Mobile Navbar brand & button to never exceed 360px
const oldNav = `<a href="#" class="flex items-center gap-2.5 shrink-0 group">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEPXbZDjNgAJJFehZFZBc6Y0TrN2MG-JQ26Tw2EdhxhhSVP97Q2eiVJj37tYGEhgwlV2y8s8TmVK0V7aBxDFAYFkyKzY-i4J9KIJk8pFqm65xy669fYvWaCM0m4mTI3Q4Ob49nihg0m3ola40Wq9XONB0W53U-3z8fDhZkoO3XNj7x0ntqbhuuyv7fYeT60zpphdMqhP8or7b6uJ_h64UJJ8bCdwlLELw3SGhvGLQG" alt="TMKG Tiffin Express" class="h-9 w-auto object-contain group-hover:scale-105 transition-transform"/>
        <div class="flex flex-col">
          <div class="flex items-center gap-2">
            <span class="font-serif font-bold text-base md:text-lg text-primary tracking-tight leading-none">TMKG Tiffin Express</span>
            <span class="inline-flex items-center gap-1 text-[10px] font-bold text-pure-veg-green bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
              <span class="w-1.5 h-1.5 rounded-full bg-pure-veg-green"></span> Pure Veg
            </span>
          </div>
          <span class="text-[11px] text-ink-muted">Park Central, Birmingham B15 • Homestyle Food</span>
        </div>
      </a>`;

const newNav = `<a href="#" class="flex items-center gap-2 shrink min-w-0 group">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEPXbZDjNgAJJFehZFZBc6Y0TrN2MG-JQ26Tw2EdhxhhSVP97Q2eiVJj37tYGEhgwlV2y8s8TmVK0V7aBxDFAYFkyKzY-i4J9KIJk8pFqm65xy669fYvWaCM0m4mTI3Q4Ob49nihg0m3ola40Wq9XONB0W53U-3z8fDhZkoO3XNj7x0ntqbhuuyv7fYeT60zpphdMqhP8or7b6uJ_h64UJJ8bCdwlLELw3SGhvGLQG" alt="TMKG Tiffin Express" class="h-8 sm:h-9 w-auto object-contain shrink-0 group-hover:scale-105 transition-transform"/>
        <div class="flex flex-col min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="font-serif font-bold text-sm sm:text-base md:text-lg text-primary tracking-tight leading-none truncate">TMKG Tiffin Express</span>
            <span class="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-pure-veg-green bg-green-50 px-2 py-0.5 rounded-full border border-green-200 shrink-0">
              <span class="w-1.5 h-1.5 rounded-full bg-pure-veg-green"></span> Pure Veg
            </span>
          </div>
          <span class="text-[10px] sm:text-[11px] text-ink-muted truncate">Park Central, B15 • Homestyle Food</span>
        </div>
      </a>`;

if (html.includes(oldNav)) {
  html = html.replace(oldNav, newNav);
}

// 3. Make the Basket button compact on mobile
const oldCartBtn = `<button onclick="openCartDrawer()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary-container transition-all">
          <span class="material-symbols-outlined text-[16px]">shopping_bag</span>
          <span id="nav-cart-btn-label">Basket (£0.00)</span>
        </button>`;

const newCartBtn = `<button onclick="openCartDrawer()" class="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary-container transition-all shrink-0">
          <span class="material-symbols-outlined text-[16px]">shopping_bag</span>
          <span id="nav-cart-btn-label"><span class="sm:hidden">£0.00</span><span class="hidden sm:inline">Basket (£0.00)</span></span>
        </button>`;

if (html.includes(oldCartBtn)) {
  html = html.replace(oldCartBtn, newCartBtn);
}

// 4. Update the updateCartUI function so it supports both mobile & desktop label if needed
html = html.replace(`cartBtnLabel.textContent = \`Basket (\${formatPrice(cartState.total)})\`;`,
`cartBtnLabel.innerHTML = \`<span class="sm:hidden">\${formatPrice(cartState.total)}</span><span class="hidden sm:inline">Basket (\${formatPrice(cartState.total)})</span>\`;`);

fs.writeFileSync(indexPath, html, 'utf8');
console.log('Mobile nav and overflow fixes applied successfully!');

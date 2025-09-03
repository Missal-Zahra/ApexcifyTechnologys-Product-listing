/* script.js - Luxura gallery (all interactions) */

/* ---------- PRODUCTS DATA (prices in PKR) ---------- */
const productsData = {
  watches: [
    { id:"w1", title:"Rolex Submariner", brand:"Rolex", price:"PKR 3,500,000", img:"https://m.media-amazon.com/images/I/711LjkDxOGL._AC_SY675_.jpg", desc:"Iconic diver's watch with unmatched craftsmanship." },
    { id:"w2", title:"Omega Speedmaster", brand:"Omega", price:"PKR 1,900,000", img:"https://m.media-amazon.com/images/I/81wfoTehCHL._AC_SY675_.jpg", desc:"The Moonwatch — precision and legacy." },
    { id:"w3", title:"Patek Nautilus", brand:"Patek Philippe", price:"PKR 15,200,000", img:"https://m.media-amazon.com/images/I/61Ru71FDG3L._AC_SY675_.jpg", desc:"Rare statement timepiece with timeless design." },
    { id:"w4", title:"Cartier Santos", brand:"Cartier", price:"PKR 1,850,000", img:"https://m.media-amazon.com/images/I/51PrwHk5cpL._AC_SY675_.jpg", desc:"Luxury meets classic French design." },
    { id:"w5", title:"Hublot Classic Fusion", brand:"Hublot", price:"PKR 2,850,000", img:"https://m.media-amazon.com/images/I/61zG24D1IML._AC_SY675_.jpg", desc:"Bold, modern and unmistakable." }
  ],
  bags: [
    { id:"b1", title:"Chanel Classic Flap", brand:"Chanel", price:"PKR 1,900,000", img:"https://i.pinimg.com/1200x/c0/37/fa/c037faf39cf1e04faa2508e6077fca3b.jpg", desc:"Quilted leather and timeless elegance." },
    { id:"b2", title:"Louis Vuitton Neverfull", brand:"Louis Vuitton", price:"PKR 420,000", img:"https://i.pinimg.com/1200x/ef/67/b5/ef67b571372fbd262f79484d610c309c.jpg", desc:"Iconic roomy tote for everyday luxury." },
    { id:"b3", title:"Gucci Marmont", brand:"Gucci", price:"PKR 760,000", img:"https://i.pinimg.com/736x/cd/db/8f/cddb8fb0450d8972fec8e5ccf8828645.jpg", desc:"Matelassé leather with GG logo." },
    { id:"b4", title:"Prada Galleria", brand:"Prada", price:"PKR 480,000", img:"https://i.pinimg.com/1200x/e2/35/4a/e2354a490aa6ad51bc712da64b3cb1a5.jpg", desc:"Structured saffiano leather handbag." },
    { id:"b5", title:"Dior Book Tote", brand:"Dior", price:"PKR 540,000", img:"https://i.pinimg.com/736x/05/79/82/057982026c5b84ce8fc742136747725e.jpg", desc:"Spacious and artisanally embroidered." }
  ],
  perfumes: [
    { id:"p1", title:"Chanel No.5 (100ml)", brand:"Chanel", price:"PKR 58,000", img:"https://i.pinimg.com/736x/01/b4/78/01b4787c655625956300fe5ecc1e4241.jpg", desc:"The quintessential classic perfume." },
    { id:"p2", title:"Dior Sauvage (100ml)", brand:"Dior", price:"PKR 37,000", img:"https://i.pinimg.com/736x/3c/b9/6f/3cb96f3a489e396613c188687e8c04d5.jpg", desc:"Fresh and powerful aromatic fragrance." },
    { id:"p3", title:"Tom Ford Oud Wood (50ml)", brand:"Tom Ford", price:"PKR 72,000", img:"https://i.pinimg.com/736x/fd/f3/f5/fdf3f5becbc098cb85d7f8f3bf389bb2.jpg", desc:"Warm exotic oud & rare spices." },
    { id:"p4", title:"YSL Black Opium", brand:"YSL", price:"PKR 42,000", img:"https://i.pinimg.com/1200x/38/f8/67/38f867ebfb7f89db539ca8ddca005406.jpg", desc:"Seductive and vibrant signature scent." },
    { id:"p5", title:"Creed Aventus", brand:"Creed", price:"PKR 110,000", img:"https://i.pinimg.com/736x/cb/08/e5/cb08e55638736fc4c6060244a57bc337.jpg", desc:"Powerful and sophisticated fragrance." }
  ],
  jewelry: [
    { id:"j1", title:"Cartier Love Ring", brand:"Cartier", price:"PKR 2,400,000", img:"https://i.pinimg.com/736x/39/02/8a/39028aab2f5fc26d832bbc1777be4274.jpg", desc:"Classic elegance with iconic screws." },
    { id:"j2", title:"Tiffany Diamond Pendant", brand:"Tiffany & Co.", price:"PKR 3,800,000", img:"https://i.pinimg.com/736x/79/d5/34/79d5343cf2eb47401a8c851a767eb7c6.jpg", desc:"Exceptional cut and rarity." },
    { id:"j3", title:"Bvlgari Serpenti", brand:"Bvlgari", price:"PKR 1,900,000", img:"https://i.pinimg.com/736x/29/20/4f/29204ff3774036ff5e280720051a0a07.jpg", desc:"Iconic serpentine jewelry design." }
  ],
  shoes: [
    { id:"s1", title:"Christian Louboutin Heels", brand:"Christian Louboutin", price:"PKR 240,000", img:"https://i.pinimg.com/736x/9f/da/e2/9fdae208f2a2ca091aaf6f2a72de87df.jpg", desc:"Signature red sole luxury heels." },
    { id:"s2", title:"Prada Oxfords", brand:"Prada", price:"PKR 120,000", img:"https://i.pinimg.com/736x/f8/19/8b/f8198b296dcd51e0441eb9b7e3a1d1b8.jpg", desc:"Polished leather shoes for formal wear." },
    { id:"s3", title:"Gucci Ace Sneakers", brand:"Gucci", price:"PKR 96,000", img:"https://i.pinimg.com/1200x/a8/a3/73/a8a373a14c837ae8f04993ba66764b5e.jpg", desc:"Stylish leather sneakers with logo." }
  ],
  sunglasses: [
    { id:"g1", title:"Ray-Ban Aviator", brand:"Ray-Ban", price:"PKR 28,000", img:"https://di2ponv0v5otw.cloudfront.net/posts/2025/07/09/686eba37a95105aa4dee3c2d/m_wp_686eba6424d2e77cc8318399.webp", desc:"Classic aviator sunglasses." },
    { id:"g2", title:"Dior So Real", brand:"Dior", price:"PKR 65,000", img:"https://i.pinimg.com/736x/37/ed/fe/37edfed60088e91b167f8fe660a576f6.jpg", desc:"Fashion-forward statement shades." }
  ],
  tech: [
    { id:"t1", title:"iPhone 15 Pro", brand:"Apple", price:"PKR 360,000", img:"https://i.pinimg.com/736x/45/82/d4/4582d477c55d3da7dc8c4299f9ce9204.jpg", desc:"Latest flagship with powerful performance." },
    { id:"t2", title:"MacBook Pro 14\"", brand:"Apple", price:"PKR 700,000", img:"https://i.pinimg.com/736x/c1/85/d2/c185d273498c056ca0afa7bab52a8610.jpg", desc:"Professional laptop with M-series power." },
    { id:"t3", title:"Apple Watch Ultra", brand:"Apple", price:"PKR 215,000", img:"https://i.pinimg.com/736x/6c/37/14/6c37142762fb85f149ae61c4957fd728.jpg", desc:"Rugged smartwatch for adventurers." }
  ]
};

/* ---------- RENDERING ---------- */
function createCard(item, category) {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.category = category;
  card.dataset.id = item.id;
  card.innerHTML = `
    <div class="imgwrap"><img src="${item.img}" alt="${item.title}"></div>
    <div class="name">${item.title}</div>
    <div class="brand">${item.brand}</div>
    <div class="price">${item.price}</div>
    <div class="row">
      <button class="btn gold add-cart">Add</button>
      <button class="btn add-wish">♡</button>
    </div>
    <p class="desc" style="display:none;">${item.desc}</p>
  `;
  // click opens modal
  card.addEventListener('click', (e) => {
    // if clicked add/wish buttons, stop
    if (e.target.classList.contains('add-cart') || e.target.classList.contains('add-wish')) return;
    openModal(item);
  });
  // add to cart
  card.querySelector('.add-cart').addEventListener('click', (ev) => {
    ev.stopPropagation();
    addToCart(item);
  });
  // add to wishlist
  card.querySelector('.add-wish').addEventListener('click', (ev) => {
    ev.stopPropagation();
    addToWishlist(item);
  });

  // subtle hover zoom on image
  card.querySelector('.imgwrap').addEventListener('mouseenter', () => {
    card.querySelector('img').style.transform = 'scale(1.06)';
  });
  card.querySelector('.imgwrap').addEventListener('mouseleave', () => {
    card.querySelector('img').style.transform = '';
  });

  return card;
}

function renderSectionGrid(sectionId, items) {
  const grid = document.getElementById(sectionId + 'Grid');
  if (!grid) return;
  grid.innerHTML = '';
  items.forEach(it => grid.appendChild(createCard(it, sectionId)));
}

/* render all sections */
Object.keys(productsData).forEach(section => {
  renderSectionGrid(section, productsData[section]);
});

/* ---------- FILTER + SEARCH ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  document.querySelector('.filter-btn.active')?.classList.remove('active');
  btn.classList.add('active');
  const f = btn.dataset.filter;
  filterAll(f);
}));

function filterAll(filter) {
  const cards = document.querySelectorAll('.card');
  cards.forEach(c => {
    if (filter === 'all' || c.dataset.category === filter) c.style.display = '';
    else c.style.display = 'none';
  });
}

/* search */
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll('.card');
  cards.forEach(c => {
    const name = c.querySelector('.name').textContent.toLowerCase();
    const brand = c.querySelector('.brand').textContent.toLowerCase();
    if (!q || name.includes(q) || brand.includes(q)) c.style.display = '';
    else c.style.display = 'none';
  });
});

/* ---------- MODAL ---------- */
const modal = document.getElementById('productModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalBrand = document.getElementById('modalBrand');
const modalPrice = document.getElementById('modalPrice');
const modalDesc = document.getElementById('modalDesc');
const closeModalBtn = document.getElementById('closeModal');
const addToCartModalBtn = document.getElementById('addToCartModal');
const addToWishModalBtn = document.getElementById('addToWishlistModal');

let currentModalItem = null;

function openModal(item) {
  currentModalItem = item;
  modalImg.src = item.img;
  modalTitle.textContent = item.title;
  modalBrand.textContent = item.brand;
  modalPrice.textContent = item.price;
  modalDesc.textContent = item.desc;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

closeModalBtn.addEventListener('click', closeModal);
modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
function closeModal(){
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}
addToCartModalBtn.addEventListener('click', () => { if(currentModalItem) addToCart(currentModalItem); });
addToWishModalBtn.addEventListener('click', () => { if(currentModalItem) addToWishlist(currentModalItem); });

/* ---------- CART & WISHLIST ---------- */
let cart = [];
let wishlist = [];

const cartBtn = document.getElementById('cartBtn');
const wishBtn = document.getElementById('wishlistBtn');
const cartPanel = document.getElementById('cartPanel');
const wishPanel = document.getElementById('wishPanel');
const closeCart = document.getElementById('closeCart');
const closeWish = document.getElementById('closeWish');
const cartItemsEl = document.getElementById('cartItems');
const wishItemsEl = document.getElementById('wishItems');
const cartCountEl = document.getElementById('cartCount');
const wishCountEl = document.getElementById('wishCount');
const cartTotalEl = document.getElementById('cartTotal');

cartBtn.addEventListener('click', () => { togglePanel(cartPanel); refreshCartUI(); });
wishBtn.addEventListener('click', () => { togglePanel(wishPanel); refreshWishlistUI(); });
closeCart.addEventListener('click', () => togglePanel(cartPanel));
closeWish.addEventListener('click', () => togglePanel(wishPanel));

function togglePanel(panel){
  panel.classList.toggle('show');
}

/* Add to cart */
function addToCart(item){
  const found = cart.find(i => i.id === item.id);
  if(found) found.qty += 1;
  else cart.push({...item, qty:1});
  refreshCartUI();
  showToast(`${item.title} added to cart`);
}

/* Add to wishlist */
function addToWishlist(item){
  if(wishlist.find(i => i.id === item.id)) {
    showToast('Already in wishlist');
    return;
  }
  wishlist.push(item);
  refreshWishlistUI();
  showToast(`${item.title} added to wishlist`);
}

/* Refresh UI */
function refreshCartUI(){
  cartItemsEl.innerHTML = '';
  let total = 0;
  cart.forEach(it => {
    // parse PKR to number (remove commas & non-digits)
    const numeric = parseInt(it.price.replace(/[^\d]/g,''),10) || 0;
    total += numeric * (it.qty || 1);
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <img src="${it.img}" alt="${it.title}"><div class="meta"><div style="font-weight:700">${it.title}</div><div style="font-size:13px;color:rgba(255,255,255,0.7)">${it.brand}</div><div style="margin-top:6px">${it.price} × ${it.qty || 1}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px"><button class="btn small remove">Remove</button></div>
    `;
    cartItemsEl.appendChild(div);
    div.querySelector('.remove').addEventListener('click', () => {
      cart = cart.filter(ci => ci.id !== it.id);
      refreshCartUI();
    });
  });
  cartTotalEl.textContent = `PKR ${formatNumber(total)}`;
  cartCountEl.textContent = cart.reduce((s,i)=> s + (i.qty||1),0);
}

/* Refresh wishlist */
function refreshWishlistUI(){
  wishItemsEl.innerHTML = '';
  wishlist.forEach(it => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<img src="${it.img}" alt="${it.title}"><div class="meta"><div style="font-weight:700">${it.title}</div><div style="font-size:13px;color:rgba(255,255,255,0.7)">${it.brand}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px"><button class="btn small move">Add to Cart</button><button class="btn small remove">Remove</button></div>`;
    wishItemsEl.appendChild(div);
    div.querySelector('.move').addEventListener('click', () => {
      addToCart(it);
      wishlist = wishlist.filter(wi => wi.id !== it.id);
      refreshWishlistUI();
    });
    div.querySelector('.remove').addEventListener('click', () => {
      wishlist = wishlist.filter(wi => wi.id !== it.id);
      refreshWishlistUI();
    });
  });
  wishCountEl.textContent = wishlist.length;
  wishItemsEl.querySelectorAll('.remove').forEach(btn => btn.addEventListener('click', () => {}));
}

/* ---------- THEME TOGGLE ---------- */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
  document.body.classList.toggle('theme-light');
});

/* ---------- small helpers ---------- */
function formatNumber(num){
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function showToast(message){
  // simple temporary message (small)
  const t = document.createElement('div');
  t.style.position='fixed'; t.style.bottom='22px'; t.style.left='50%'; t.style.transform='translateX(-50%)';
  t.style.padding='10px 16px'; t.style.background='rgba(0,0,0,0.75)'; t.style.color='#fff'; t.style.borderRadius='8px'; t.style.zIndex=999;
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(()=> t.remove(),1500);
}

/* ---------- footer year */
document.getElementById('year').textContent = new Date().getFullYear();


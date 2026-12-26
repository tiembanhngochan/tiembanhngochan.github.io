const SHOP_CONFIG = {
  brandName: 'Tiệm Bánh Ngọc Hân',
  phone: '0909 123 456',
  zaloUrl: 'https://zalo.me/0909123456',
  facebookUrl: 'https://facebook.com',
  address: '128 Đường Hoa Sứ, Quận Phú Nhuận, TP.HCM',
  openHours: '08:00 – 20:30 (Thứ 2 – Chủ Nhật)',
  discountThreshold: 200000,
  discountRate: 0.1,
};

const PRODUCTS = [
  {
    id: 'dua-non',
    name: 'Rau câu dừa non',
    category: 'classic',
    categoryLabel: 'Truyền thống',
    price: 75000,
    unit: 'Hộp 6 ly mini',
    image: 'images/dua-non.jpg',
    desc: 'Trong mát, giòn nhẹ với cơm dừa tươi nạo sợi mỗi sáng.',
    featured: true,
    bestSeller: true,
  },
  {
    id: 'xoai-tuoi',
    name: 'Rau câu xoài tươi',
    category: 'fruit',
    categoryLabel: 'Trái cây tươi',
    price: 85000,
    unit: 'Hộp 6 ly mini',
    image: 'images/xoai-tuoi.jpg',
    desc: 'Hai tầng béo mịn phủ xoài chín cắt hạt lựu thơm lừng.',
    featured: true,
  },
  {
    id: 'ca-phe-sua',
    name: 'Rau câu cà phê sữa',
    category: 'classic',
    categoryLabel: 'Truyền thống',
    price: 80000,
    unit: 'Hộp 6 ly mini',
    image: 'images/ca-phe-sua.jpg',
    desc: 'Ba tầng cà phê phin đậm đà, caramel dịu và cốt dừa béo.',
    featured: true,
  },
  {
    id: 'chanh-la-dua',
    name: 'Rau câu chanh lá dứa',
    category: 'fruit',
    categoryLabel: 'Trái cây tươi',
    price: 78000,
    unit: 'Hộp 6 ly mini',
    image: 'images/chanh-la-dua.jpg',
    desc: 'Thanh mát với nước cốt lá dứa tươi và lát chanh dịu nhẹ.',
    featured: true,
  },
  {
    id: 'set-tiec-4-vi',
    name: 'Set tiệc 4 vị Ngọc Hân',
    category: 'gift',
    categoryLabel: 'Tiệc & Quà tặng',
    price: 135000,
    unit: 'Hộp quà 4 ly lớn',
    image: 'images/hero-rau-cau.jpg',
    desc: 'Gồm dâu hoa cúc, xoài tươi, tầng cam dừa và chanh lá dứa.',
    featured: false,
    bestSeller: true,
  },
  {
    id: 'sinh-nhat-xoai',
    name: 'Ổ sinh nhật xoài dừa',
    category: 'gift',
    categoryLabel: 'Tiệc & Quà tặng',
    price: 225000,
    unit: 'Ổ 18cm tặng nến',
    image: 'images/xoai-tuoi.jpg',
    desc: 'Ít ngọt, không ngấy, nhận ghi chữ chúc mừng theo yêu cầu.',
    featured: false,
  },
];

const CART_KEY = 'ngoc_han_cart_v1';

function formatVnd(n) {
  return new Intl.NumberFormat('vi-VN').format(Math.round(n)) + 'đ';
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const total = loadCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach((el) => {
    el.textContent = total;
    el.style.display = total > 0 ? 'inline-flex' : 'none';
  });
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const cart = loadCart();
  const existing = cart.find((i) => i.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, qty: 1 });
  saveCart(cart);
  renderCart();
  document.getElementById('cartOverlay')?.classList.add('open');
}

function changeQty(productId, delta) {
  const cart = loadCart()
    .map((item) => item.id === productId ? { ...item, qty: item.qty + delta } : item)
    .filter((item) => item.qty > 0);
  saveCart(cart);
  renderCart();
}

function renderProducts(targetId, list) {
  const grid = document.getElementById(targetId);
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#7b4e3e;">Chưa tìm thấy món phù hợp.</p>';
    return;
  }
  grid.innerHTML = list.map((p) => `
    <article class="product-card">
      <div class="product-thumb">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" onerror="this.style.opacity='0.15'">
        ${p.bestSeller ? '<span class="best-badge">Best<br>Seller</span>' : ''}
      </div>
      <div class="product-body">
        <div class="product-cat">${escapeHtml(p.categoryLabel)}</div>
        <h3>${escapeHtml(p.name)}</h3>
        <p class="product-desc">${escapeHtml(p.desc)}</p>
        <div class="product-foot">
          <div>
            <div style="font-size:11px;color:#986d5d;">${escapeHtml(p.unit)}</div>
            <div class="product-price">${formatVnd(p.price)}</div>
          </div>
          <button type="button" class="btn btn-soft" onclick="addToCart('${p.id}')">+ Thêm</button>
        </div>
      </div>
    </article>
  `).join('');
}

function buildCartDrawer() {
  if (document.getElementById('cartOverlay')) return;
  const el = document.createElement('div');
  el.className = 'overlay';
  el.id = 'cartOverlay';
  el.innerHTML = `
    <div class="drawer">
      <div class="drawer-head">
        <h2 style="font-size:22px;">Giỏ bánh của bạn</h2>
        <button type="button" class="qty-btn" id="closeCartBtn" aria-label="Đóng">✕</button>
      </div>
      <div class="drawer-body" id="cartBody"></div>
      <div class="drawer-foot" id="cartFoot"></div>
    </div>
  `;
  document.body.appendChild(el);
  document.getElementById('closeCartBtn').addEventListener('click', () => el.classList.remove('open'));
  el.addEventListener('click', (e) => { if (e.target === el) el.classList.remove('open'); });
  document.querySelectorAll('[data-open-cart]').forEach((btn) =>
    btn.addEventListener('click', () => { renderCart(); el.classList.add('open'); })
  );
}

function renderCart() {
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if (!body || !foot) return;

  const cart = loadCart()
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      return p ? { ...p, qty: item.qty } : null;
    })
    .filter(Boolean);

  if (!cart.length) {
    body.innerHTML = '<p style="text-align:center;color:#7b4e3e;padding:40px 0;">Giỏ bánh đang trống. Chọn vài vị rau câu mát lạnh nhé!</p>';
    foot.innerHTML = '<a href="san-pham.html" class="btn btn-primary" style="width:100%;">Xem thực đơn</a>';
    return;
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = subtotal >= SHOP_CONFIG.discountThreshold ? Math.round(subtotal * SHOP_CONFIG.discountRate) : 0;
  const total = subtotal - discount;
  const remain = Math.max(0, SHOP_CONFIG.discountThreshold - subtotal);

  body.innerHTML = `
    <div class="promo-box">
      ${remain > 0
        ? `Thêm <strong>${formatVnd(remain)}</strong> để được <strong>GIẢM 10%</strong> mùa lễ!`
        : `<span style="color:#5f9937;font-weight:700;">Đã áp dụng ưu đãi GIẢM 10% (-${formatVnd(discount)})!</span>`}
    </div>
    ${cart.map((i) => `
      <div class="cart-item">
        <img src="${escapeHtml(i.image)}" alt="${escapeHtml(i.name)}">
        <div style="flex:1;">
          <strong>${escapeHtml(i.name)}</strong>
          <div style="font-size:12px;color:#8a6051;">${escapeHtml(i.unit)}</div>
          <div class="qty-row">
            <button class="qty-btn" onclick="changeQty('${i.id}', -1)">−</button>
            <span>${i.qty}</span>
            <button class="qty-btn" onclick="changeQty('${i.id}', 1)">+</button>
            <strong style="margin-left:auto;color:#c43f5a;">${formatVnd(i.price * i.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('')}
  `;

  foot.innerHTML = `
    <div style="display:grid;gap:6px;font-size:14px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;"><span>Tạm tính</span><strong>${formatVnd(subtotal)}</strong></div>
      ${discount > 0 ? `<div style="display:flex;justify-content:space-between;color:#5f9937;"><span>Giảm 10% mùa lễ</span><strong>-${formatVnd(discount)}</strong></div>` : ''}
      <div style="display:flex;justify-content:space-between;font-size:16px;"><strong>Tổng cộng</strong><strong style="color:#c43f5a;">${formatVnd(total)}</strong></div>
    </div>
    <button type="button" class="btn btn-primary" style="width:100%;margin-bottom:8px;" id="copyOrderZaloBtn">Sao chép đơn gửi Zalo</button>
    <a href="${SHOP_CONFIG.zaloUrl}" target="_blank" rel="noreferrer" class="btn btn-outline" style="width:100%;">Mở Zalo đặt ngay</a>
  `;

  document.getElementById('copyOrderZaloBtn').addEventListener('click', () => {
    const lines = [
      'Xin chào Tiệm Bánh Ngọc Hân, mình muốn đặt:',
      ...cart.map((i, idx) => `${idx + 1}. ${i.name} (${i.unit}) x${i.qty} = ${formatVnd(i.price * i.qty)}`),
      `Tổng cộng: ${formatVnd(total)}`,
    ];
    navigator.clipboard?.writeText(lines.join('\n')).catch(() => {});
    alert('Đã sao chép nội dung đơn hàng! Bạn dán vào Zalo để gửi tiệm nhé.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  buildCartDrawer();
  updateCartBadge();

  // Trang chủ: sản phẩm nổi bật
  renderProducts('featuredProducts', PRODUCTS.filter((p) => p.featured));

  // Trang sản phẩm: đầy đủ + lọc + tìm kiếm
  if (document.getElementById('allProducts')) {
    let activeCat = 'all';
    const searchInput = document.getElementById('searchInput');
    const applyFilter = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      const filtered = PRODUCTS.filter((p) =>
        (activeCat === 'all' || p.category === activeCat) &&
        (!q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
      );
      renderProducts('allProducts', filtered);
    };
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.dataset.cat;
        applyFilter();
      });
    });
    searchInput?.addEventListener('input', applyFilter);
    applyFilter();
  }

  // Form liên hệ
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = [
      'Yêu cầu đặt bánh từ website Tiệm Bánh Ngọc Hân:',
      `Họ tên: ${contactForm.name.value}`,
      `SĐT: ${contactForm.phone.value}`,
      `Dịp đặt: ${contactForm.occasion.value}`,
      `Ngày nhận: ${contactForm.date.value || 'Chưa cố định'}`,
      `Ghi chú: ${contactForm.note.value}`,
    ].join('\n');
    navigator.clipboard?.writeText(msg).catch(() => {});
    document.getElementById('contactResult').innerHTML =
      '<div class="promo-box" style="margin-bottom:14px;">Đã ghi nhận & sao chép lời nhắn! Bạn có thể dán thẳng vào Zalo để tiệm phản hồi nhanh nhất.</div>';
    contactForm.reset();
  });
});

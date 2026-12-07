const products = [
  { name: "Rau câu dừa", icon: "🥥", desc: "Béo thơm nước cốt dừa, mát lạnh.", detail: "Rau câu dừa làm từ nước cốt dừa tươi, béo thơm, mát lạnh. Phù hợp ăn vặt, cúng, tiệc nhỏ. Làm mới mỗi ngày.", price: "35.000đ / khay", img: "images/rau-cau-dua.webp", soldOut: false },
  { name: "Rau câu trái cây", icon: "🍓", desc: "Nhiều vị trái cây tươi mát.", detail: "Nhiều vị trái cây tươi mát, màu sắc bắt mắt, hợp cho trẻ nhỏ và tiệc sinh nhật.", price: "40.000đ / khay", img: "", soldOut: false },
  { name: "Rau câu 3D hoa", icon: "🌸", desc: "Hình hoa nổi, đẹp mắt cho tiệc.", detail: "Rau câu tạo hình hoa nổi 3D tinh xảo, đẹp mắt, thích hợp làm quà tặng và bày tiệc.", price: "120.000đ / bộ", img: "", soldOut: false },
  { name: "Rau câu flan", icon: "🍮", desc: "Hai lớp flan trứng mềm mịn.", detail: "Hai lớp: rau câu mát và flan trứng mềm mịn, vị béo nhẹ, ít ngọt.", price: "45.000đ / khay", img: "", soldOut: false },
  { name: "Rau câu cà phê", icon: "☕", desc: "Vị cà phê đậm đà, ít ngọt.", detail: "Vị cà phê đậm đà, ít ngọt, thơm nhẹ, hợp người thích vị đắng thanh.", price: "40.000đ / khay", img: "", soldOut: false },
  { name: "Rau câu lá dứa", icon: "🌿", desc: "Thơm mùi lá dứa tự nhiên.", detail: "Làm từ nước lá dứa tự nhiên, thơm dịu, màu xanh đẹp mắt.", price: "35.000đ / khay", img: "", soldOut: false },
  { name: "Rau câu trái dừa", icon: "🥥", desc: "Đựng trong trái dừa, quà tặng độc đáo.", detail: "Rau câu đổ trong trái dừa tươi, độc đáo, thích hợp làm quà tặng.", price: "30.000đ / trái", img: "", soldOut: false },
  { name: "Rau câu đặt theo yêu cầu", icon: "🎂", desc: "Theo số lượng, hình dáng, hương vị.", detail: "Nhận làm theo số lượng, hình dáng và hương vị bạn muốn. Nhắn Zalo để tiệm tư vấn và báo giá.", price: "Liên hệ", img: "", soldOut: false }
];

const list = document.getElementById("product-list");
const ZALO = "https://zalo.me/0772789769";

function orderLink(name) {
  return `${ZALO}?text=${encodeURIComponent("Chào tiệm, mình muốn đặt: " + name)}`;
}

if (list) {
  products.forEach((p, i) => {
    const pic = p.img ? `<img src="${p.img}" alt="${p.name}">` : p.icon;
    const tag = p.soldOut
      ? '<span class="tag-off">Hết hàng</span>'
      : '<span class="tag-on">Còn hàng</span>';
    const btn = p.soldOut
      ? `<span class="btn btn-off">Hết hàng</span>`
      : `<a class="btn" target="_blank" href="${orderLink(p.name)}">Đặt hàng</a>`;
    list.innerHTML += `
      <div class="card" data-index="${i}">
        <div class="pic">${pic}${tag}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p class="price">${p.price}</p>
        ${btn}
      </div>`;
  });

  const modal = document.createElement("div");
  modal.className = "modal";
  modal.innerHTML = `
    <div class="modal-box">
      <button class="modal-close" aria-label="Đóng">×</button>
      <div class="modal-pic"></div>
      <div class="modal-info">
        <h2></h2>
        <p class="modal-price"></p>
        <p class="modal-desc"></p>
        <a class="btn" target="_blank">Đặt hàng qua Zalo</a>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const $ = s => modal.querySelector(s);

  function openModal(i) {
    const p = products[i];
    $(".modal-pic").innerHTML = p.img ? `<img src="${p.img}" alt="${p.name}">` : `<span>${p.icon}</span>`;
    $(".modal-info h2").textContent = p.name;
    $(".modal-price").textContent = p.price;
    $(".modal-desc").textContent = p.detail || p.desc;

    const orderBtn = $(".modal-info .btn");
    if (p.soldOut) {
      orderBtn.textContent = "Hết hàng";
      orderBtn.removeAttribute("href");
      orderBtn.classList.add("btn-off");
    } else {
      orderBtn.textContent = "Đặt hàng qua Zalo";
      orderBtn.href = orderLink(p.name);
      orderBtn.classList.remove("btn-off");
    }
    modal.classList.add("open");
  }

  document.addEventListener("click", e => {
    if (e.target.closest(".card a.btn")) return;
    const card = e.target.closest(".card");
    if (card) { openModal(card.dataset.index); return; }
    if (e.target === modal || e.target.classList.contains("modal-close")) {
      modal.classList.remove("open");
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") modal.classList.remove("open");
  });
}
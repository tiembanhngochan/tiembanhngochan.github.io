const dongCua = false;
const lyDo = "Nghỉ Tết Nguyên Đán";
const moLaiNgay = "05/02/2027";

function hienNghiLe() {
  document.documentElement.style.overflow = "hidden";
  const o = document.createElement("div");
  o.className = "closed-screen";
  o.innerHTML = `
    <div class="closed-box">
            <img class="closed-logo" src="images/logo.jpg" alt="Tiệm Bánh Ngọc Hân">
      <h1>Tiệm Bánh Ngọc Hân</h1>
      <h2>${lyDo}</h2>
      <p>Tiệm xin phép nghỉ và sẽ <strong>mở cửa trở lại ngày ${moLaiNgay}</strong>.</p>
      <p>Cảm ơn bạn đã ủng hộ, hẹn gặp lại bạn!</p>
    </div>`;
  document.body.appendChild(o);
}

if (dongCua) {
  if (document.body) hienNghiLe();
  else document.addEventListener("DOMContentLoaded", hienNghiLe);
}
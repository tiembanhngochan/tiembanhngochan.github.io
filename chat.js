(function () {
  const ZALO = "https://zalo.me/0772789769";
  const FACEBOOK = "https://www.facebook.com/profile.php?id=61592739145845";

  const w = document.createElement("div");
  w.className = "otter-widget";
  w.innerHTML = `
    <div class="chat-box" id="chatBox">
      <div class="chat-head"><span>Trợ lý Ngọc Hân</span><button id="chatClose">✕</button></div>
      <div class="chat-msgs" id="chatMsgs"></div>
      <form class="chat-form" id="chatForm">
        <input id="chatInput" placeholder="Nhập câu hỏi..." autocomplete="off">
        <button type="submit">Gửi</button>
      </form>
    </div>
    <div class="otter-menu" id="otterMenu">
      <a class="o-fb" href="${FACEBOOK}" target="_blank" title="Facebook" aria-label="Facebook">f</a>
      <a class="o-zalo" href="${ZALO}" target="_blank" title="Zalo" aria-label="Zalo">Zalo</a>
      <button class="o-ai" id="openAI" title="Chat AI" aria-label="Chat AI">🤖</button>
    </div>
    <button class="otter-btn" id="otterBtn" aria-label="Liên hệ"></button>`;
  document.body.appendChild(w);

  const $ = id => document.getElementById(id);
  const menu = $("otterMenu"), box = $("chatBox"), msgs = $("chatMsgs");

  const canHover = window.matchMedia("(hover: hover)").matches;
  let closeTimer;
  if (canHover) {
    w.addEventListener("mouseenter", () => {
      clearTimeout(closeTimer);
      if (!box.classList.contains("open")) menu.classList.add("open");
    });
    w.addEventListener("mouseleave", () => {
      closeTimer = setTimeout(() => menu.classList.remove("open"), 300);
    });
  }

  $("otterBtn").onclick = () => {
    if (box.classList.contains("open")) { box.classList.remove("open"); return; }
    menu.classList.toggle("open");
  };

  $("openAI").onclick = () => {
    menu.classList.remove("open");
    box.classList.add("open");
    if (!msgs.children.length) {
      add("bot", "Chào bạn! Mình là trợ lý của Tiệm Bánh Ngọc Hân. Bạn muốn hỏi về sản phẩm, giá, địa chỉ hay cách đặt hàng?");
    }
    $("chatInput").focus();
  };
  $("chatClose").onclick = () => box.classList.remove("open");

  function add(who, text) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function reply(q) {
    q = q.toLowerCase();
    if (/giá|bao nhiêu|nhiêu/.test(q)) return "Bạn xem giá từng loại ở trang Sản phẩm nhé. Nếu đặt số lượng lớn hoặc làm theo yêu cầu, nhắn Zalo 0772 789 769 để tiệm báo giá.";
    if (/địa chỉ|ở đâu|đường|chỗ nào/.test(q)) return "Tiệm ở 301/31/6b Trần Xuân Soạn, Quận 7, TPHCM. Trang Liên hệ có bản đồ chỉ đường.";
    if (/đặt|mua|order/.test(q)) return "Bạn bấm nút Đặt hàng ở trang Sản phẩm, hoặc nhắn Zalo / gọi 0772 789 769 để tiệm lên đơn.";
    if (/ship|giao|vận chuyển/.test(q)) return "Về giao hàng, bạn nhắn Zalo 0772 789 769 để tiệm báo phí và thời gian theo địa chỉ của bạn.";
    if (/giờ|mở cửa|mấy giờ/.test(q)) return "Bạn nhắn Zalo hoặc gọi 0772 789 769 để hỏi giờ nhận đơn chính xác nhé.";
    if (/sản phẩm|loại|vị|menu|bánh|rau câu/.test(q)) return "Tiệm có rau câu dừa, trái cây, 3D hoa, flan, cà phê, lá dứa, trái dừa và nhận làm theo yêu cầu. Xem hình ở trang Sản phẩm nhé.";
    if (/số|sđt|điện thoại|zalo|liên hệ/.test(q)) return "Số điện thoại / Zalo của tiệm: 0772 789 769.";
    if (/chào|hello|hi|xin chào/.test(q)) return "Chào bạn! Bạn cần tiệm tư vấn gì ạ?";
    return "Mình chưa hiểu rõ câu này. Bạn nhắn Zalo hoặc gọi 0772 789 769 để tiệm trả lời trực tiếp nhé.";
  }

  const history = [];
  $("chatForm").onsubmit = async e => {
    e.preventDefault();
    const v = $("chatInput").value.trim();
    if (!v) return;
    add("me", v);
    history.push({ role: "user", content: v });
    $("chatInput").value = "";

    const typing = document.createElement("div");
    typing.className = "msg bot";
    typing.textContent = "Đang trả lời...";
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history })
      });
      if (!r.ok) throw new Error("no api");
      const d = await r.json();
      typing.remove();
      add("bot", d.reply);
      history.push({ role: "assistant", content: d.reply });
    } catch (err) {
      typing.remove();
      const t = reply(v);
      add("bot", t);
      history.push({ role: "assistant", content: t });
    }
  };
})();
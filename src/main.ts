import "./style.css";

type Day = { title: string; theme: string; task: string; prompt: string };
type Entry = { mood: string; note: string; updatedAt: string };
type Store = { completed: number[]; entries: Record<number, Entry>; startedAt: string };

const days: Day[] = [
  { title: "Dừng lại", theme: "RESET", task: "Dành 10 phút ngồi yên. Không lướt điện thoại, không tìm cách trốn khỏi suy nghĩ.", prompt: "Điều gì đang khiến mình mệt nhất?" },
  { title: "Nhìn thẳng", theme: "RESET", task: "Viết ra 3 điều đang làm mình không hài lòng. Chỉ gọi tên chúng, chưa cần giải quyết.", prompt: "Mình đang né tránh điều gì?" },
  { title: "Tử tế với bản thân", theme: "RESET", task: "Nói với bản thân một câu mà mình sẽ nói với người mình thương khi họ gặp khó khăn.", prompt: "Nếu là bạn thân, mình sẽ khuyên gì?" },
  { title: "Dọn một góc nhỏ", theme: "RESET", task: "Dọn bàn, phòng hoặc màn hình điện thoại trong 15 phút.", prompt: "Không gian gọn hơn làm mình thấy thế nào?" },
  { title: "Ngủ có trách nhiệm", theme: "RESET", task: "Đặt giờ đi ngủ tối nay. Trước khi ngủ 30 phút, rời màn hình.", prompt: "Thói quen nào đang lấy mất năng lượng của mình?" },
  { title: "Cơ thể cũng cần được nghe", theme: "RESET", task: "Đi bộ hoặc vận động nhẹ 20 phút, uống đủ nước.", prompt: "Cơ thể đang muốn nhắn điều gì?" },
  { title: "Tổng kết tuần một", theme: "RESET", task: "Đọc lại ghi chú 6 ngày qua. Chọn một điều nhỏ sẽ tiếp tục duy trì.", prompt: "Mình đã làm tốt điều gì dù rất nhỏ?" },
  { title: "Ranh giới đầu tiên", theme: "BOUNDARIES", task: "Nhận diện một việc mình thường đồng ý dù không muốn.", prompt: "Mình sợ điều gì khi nói không?" },
  { title: "Tập nói không", theme: "BOUNDARIES", task: "Từ chối một yêu cầu không phù hợp bằng câu ngắn, lịch sự và rõ ràng.", prompt: "Mình có thể từ chối mà không thấy có lỗi không?" },
  { title: "Không cần giải thích quá nhiều", theme: "BOUNDARIES", task: "Khi đưa ra lựa chọn cá nhân, đừng giải thích dài dòng chỉ để được chấp thuận.", prompt: "Mình đang cố làm hài lòng ai?" },
  { title: "Chọn điều đáng ưu tiên", theme: "BOUNDARIES", task: "Viết 3 ưu tiên quan trọng nhất của mình trong giai đoạn này.", prompt: "Điều gì xứng đáng nhận thời gian của mình?" },
  { title: "Rời khỏi so sánh", theme: "BOUNDARIES", task: "Ẩn hoặc tạm ngừng theo dõi một nguồn khiến mình liên tục so sánh bản thân.", prompt: "Mình đang đo giá trị bản thân bằng thước đo nào?" },
  { title: "Tôn trọng thời gian", theme: "BOUNDARIES", task: "Dành 30 phút cho việc của mình mà không để tin nhắn hay mạng xã hội chen vào.", prompt: "Mình muốn dùng thời gian tốt hơn ra sao?" },
  { title: "Tổng kết tuần hai", theme: "BOUNDARIES", task: "Ghi lại một ranh giới mình đã giữ được hoặc cần luyện thêm.", prompt: "Ranh giới nào giúp mình nhẹ lòng nhất?" },
  { title: "Đứng thẳng", theme: "CONFIDENCE", task: "Đi đứng chậm rãi, nhìn thẳng, nói rõ ràng trong một cuộc trò chuyện hôm nay.", prompt: "Khi không thu mình lại, mình cảm thấy gì?" },
  { title: "Giữ lời với mình", theme: "CONFIDENCE", task: "Chọn một việc nhỏ và hoàn thành đúng như đã hứa với bản thân.", prompt: "Mình có thể tin mình ở điểm nào?" },
  { title: "Dám bắt đầu", theme: "CONFIDENCE", task: "Làm 15 phút một việc mình trì hoãn vì sợ không đủ giỏi.", prompt: "Nếu không cần hoàn hảo, mình sẽ bắt đầu gì?" },
  { title: "Nói điều mình nghĩ", theme: "CONFIDENCE", task: "Chia sẻ một ý kiến thật lòng, bình tĩnh và tôn trọng người nghe.", prompt: "Mình đã im lặng khi muốn nói điều gì?" },
  { title: "Ghi nhận tiến bộ", theme: "CONFIDENCE", task: "Liệt kê 5 điều mình đã vượt qua hoặc làm được trong thời gian qua.", prompt: "Mình thường xem nhẹ nỗ lực nào của mình?" },
  { title: "Chăm chút bản thân", theme: "CONFIDENCE", task: "Mặc một bộ đồ khiến mình thấy tự tin, chăm sóc diện mạo theo cách mình thích.", prompt: "Điều gì khiến mình thấy là chính mình?" },
  { title: "Tổng kết tuần ba", theme: "CONFIDENCE", task: "Chọn một khoảnh khắc gần đây mình đã can đảm hơn trước.", prompt: "Sự tự tin của mình đang thay đổi thế nào?" },
  { title: "Một mục tiêu rõ ràng", theme: "BUILD", task: "Chọn một mục tiêu 30 ngày tiếp theo và viết lý do nó quan trọng.", prompt: "Mình muốn xây dựng cuộc sống như thế nào?" },
  { title: "Chia nhỏ hành động", theme: "BUILD", task: "Biến mục tiêu thành 3 bước nhỏ có thể làm ngay trong tuần.", prompt: "Bước nhỏ nhất mình có thể làm hôm nay là gì?" },
  { title: "Kỷ luật không cần hoàn hảo", theme: "BUILD", task: "Làm 25 phút tập trung cho mục tiêu, không chờ có động lực.", prompt: "Điều gì giúp mình tiếp tục khi không có hứng?" },
  { title: "Học một điều mới", theme: "BUILD", task: "Dành 20 phút học một kỹ năng hoặc kiến thức phục vụ mục tiêu.", prompt: "Mình muốn giỏi hơn ở điều gì?" },
  { title: "Chọn môi trường", theme: "BUILD", task: "Chủ động kết nối với một người hoặc cộng đồng khiến mình muốn phát triển.", prompt: "Ai hoặc điều gì đang ảnh hưởng đến mình?" },
  { title: "Một ngày có chủ đích", theme: "BUILD", task: "Lên kế hoạch 3 việc quan trọng cho ngày mai và hoàn thành việc đầu tiên.", prompt: "Mình muốn ngày mai khác hôm nay ở điểm nào?" },
  { title: "Viết lời cam kết", theme: "BUILD", task: "Viết 5 nguyên tắc mình muốn sống theo sau hành trình này.", prompt: "Mình không muốn quay lại phiên bản nào của mình?" },
  { title: "Ngày 30 — Bắt đầu lại", theme: "REBORN", task: "Đọc lại toàn bộ hành trình. Chọn 3 thói quen sẽ giữ lại và tự ghi nhận mình.", prompt: "Từ hôm nay, mình chọn trở thành người như thế nào?" }
];

const KEY = "reborn-30-days-v1";
const blankStore = (): Store => ({ completed: [], entries: {}, startedAt: new Date().toISOString() });
let store: Store = load();
let activeDay = Math.min(30, Math.max(1, store.completed.length + 1));

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...blankStore(), ...JSON.parse(raw) } as Store : blankStore();
  } catch { return blankStore(); }
}
function save() { localStorage.setItem(KEY, JSON.stringify(store)); }
function esc(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
function render() {
  const done = store.completed.length;
  const pct = Math.round(done / 30 * 100);
  const day = days[activeDay - 1];
  const entry = store.entries[activeDay] || { mood: "", note: "", updatedAt: "" };
  document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
    <main class="shell">
      <header class="topbar"><div class="brand"><span class="brand-mark">R</span><span>REBORN<span class="muted"> / 30 DAYS</span></span></div><span class="status">YOUR RESET STARTS HERE</span></header>
      <section class="hero">
        <p class="eyebrow">A QUIETER, STRONGER YOU</p>
        <h1>Không cần trở thành<br><em>một ai khác.</em></h1>
        <p class="hero-copy">Chỉ cần từng ngày, trở lại gần hơn với chính mình.</p>
        <div class="progress-card"><div class="progress-head"><span>HÀNH TRÌNH CỦA MÀY</span><strong>${done}<small> / 30 NGÀY</small></strong></div><div class="track"><span style="width:${pct}%"></span></div><div class="progress-foot"><span>${pct}% hoàn thành</span><span>${30-done} ngày còn lại</span></div></div>
      </section>
      <section class="today">
        <div class="section-line"><span class="eyebrow">TODAY'S FOCUS</span><span class="date-chip">DAY ${String(activeDay).padStart(2,"0")} / 30</span></div>
        <div class="day-card">
          <div class="day-meta"><span>${day.theme}</span><span>${store.completed.includes(activeDay) ? "✓ COMPLETED" : "IN PROGRESS"}</span></div>
          <h2>${day.title}</h2><p class="task">${day.task}</p>
          <div class="prompt"><span>✳ REFLECTION</span><p>${day.prompt}</p></div>
          <div class="mood-label">TÂM TRẠNG HÔM NAY</div>
          <div class="moods">${["😔","😐","🙂","😊","🔥"].map(m=>`<button class="mood ${entry.mood===m?"selected":""}" data-mood="${m}" aria-label="Tâm trạng ${m}">${m}</button>`).join("")}</div>
          <label class="note-label" for="journal">GHI CHÚ CỦA MÀY</label>
          <textarea id="journal" placeholder="Viết thật lòng. Không ai chấm điểm ở đây...">${esc(entry.note)}</textarea>
          <div class="actions"><button class="btn-secondary" id="save-note">Lưu ghi chú</button><button class="btn-primary" id="complete">${store.completed.includes(activeDay) ? "Bỏ hoàn thành" : "Đánh dấu hoàn thành"} <span>↗</span></button></div>
        </div>
      </section>
      <section class="journey"><div class="section-line"><span class="eyebrow">THE 30-DAY JOURNEY</span><span class="muted">${done} / 30 DONE</span></div><div class="day-grid">${days.map((d,i)=>`<button class="day-tile ${store.completed.includes(i+1)?"done":""} ${activeDay===i+1?"active":""}" data-day="${i+1}"><span>${String(i+1).padStart(2,"0")}</span><small>${store.completed.includes(i+1)?"✓":i===activeDay-1?"NOW":"·"}</small></button>`).join("")}</div></section>
      <section class="reminder"><div><span class="eyebrow">DAILY REMINDER</span><h3>06:00 — Một ngày mới.</h3><p>Cho phép thông báo để nhận nhắc nhở khi hệ thống hỗ trợ.</p></div><button class="btn-secondary" id="notify">Bật thông báo</button></section>
      <footer><span class="brand-mark small">R</span><p>REBORN — 30 DAYS<br><span>Không cần vội. Đừng bỏ rơi chính mình.</span></p><button id="reset" class="reset">Đặt lại hành trình</button></footer>
    </main>`;
  bind();
}
function bind() {
  document.querySelectorAll<HTMLButtonElement>("[data-day]").forEach(b=>b.addEventListener("click",()=>{activeDay=Number(b.dataset.day);render();}));
  document.querySelectorAll<HTMLButtonElement>("[data-mood]").forEach(b=>b.addEventListener("click",()=>{
    const old=store.entries[activeDay] || {mood:"",note:"",updatedAt:""};
    store.entries[activeDay]={...old,mood:b.dataset.mood||"",updatedAt:new Date().toISOString()}; save(); render();
  }));
  document.querySelector<HTMLButtonElement>("#save-note")!.addEventListener("click",()=>{
    const old=store.entries[activeDay] || {mood:"",note:"",updatedAt:""};
    store.entries[activeDay]={...old,note:document.querySelector<HTMLTextAreaElement>("#journal")!.value,updatedAt:new Date().toISOString()}; save();
    const btn=document.querySelector<HTMLButtonElement>("#save-note")!; btn.textContent="Đã lưu ✓"; setTimeout(()=>btn.textContent="Lưu ghi chú",1200);
  });
  document.querySelector<HTMLButtonElement>("#complete")!.addEventListener("click",()=>{
    store.completed=store.completed.includes(activeDay)?store.completed.filter(n=>n!==activeDay):[...store.completed,activeDay].sort((a,b)=>a-b);
    save(); render();
  });
  document.querySelector<HTMLButtonElement>("#notify")!.addEventListener("click",async()=>{
    if (!("Notification" in window)) { alert("Trình duyệt này không hỗ trợ thông báo."); return; }
    const permission=await Notification.requestPermission();
    alert(permission==="granted" ? "Đã cấp quyền thông báo. Để nhận nhắc lúc 06:00 khi ứng dụng đóng, cần cấu hình thêm máy chủ Web Push." : "Chưa được cấp quyền thông báo.");
  });
  document.querySelector<HTMLButtonElement>("#reset")!.addEventListener("click",()=>{
    if(confirm("Xóa toàn bộ tiến độ và nhật ký trên thiết bị này?")){store=blankStore();activeDay=1;save();render();}
  });
}
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(console.error));
}
render();
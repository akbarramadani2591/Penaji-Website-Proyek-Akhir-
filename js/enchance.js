/* PENAJI - enhance.js: muat SETELAH js/app.js */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mk = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };

  // reveal sekali untuk elemen baru
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  const reveal = (el) => { el.classList.add("reveal"); reduce ? el.classList.add("in") : io.observe(el); };

  // progress bar + tombol ke atas
  const bar = mk("div", "scroll-bar"), up = mk("button", "to-top", "↑");
  up.type = "button"; up.setAttribute("aria-label", "Kembali ke atas");
  up.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.body.append(bar, up);
  addEventListener("scroll", () => {
    const h = document.documentElement;
    bar.style.width = (scrollY / (h.scrollHeight - innerHeight || 1)) * 100 + "%";
    up.classList.toggle("show", scrollY > 600);
  }, { passive: true });

  // orb dekoratif di hero
  const hero = $("#beranda");
  hero.append(mk("i", "orb o1"), mk("i", "orb o2"));

  // peluncur cepat: pilih jenis aspirasi -> lompat ke formulir dengan kategori terisi
  const quick = [
    ["💡", "Saran", "Punya ide untuk HMJTI atau jurusan? Ceritakan di sini."],
    ["📣", "Kritik", "Ada yang perlu dibenahi? Sampaikan dengan baik dan jelas."],
    ["🚀", "Usulan Program Kerja", "Usulkan kegiatan baru yang seru untuk mahasiswa JTI."],
    ["💬", "Lainnya", "Hal lain yang ingin kamu sampaikan ke pengurus."],
  ];
  const qs = mk("section", "quick", `<div class="container">
    <div class="qk-head"><span class="qk-pill">Mulai dari sini</span><h2>Hari ini, kamu mau menyampaikan apa?</h2><p>Pilih jenisnya, formulir langsung terisi dan siap kamu tulis.</p></div>
    <div class="qk-grid">${quick.map(([i, k, d]) => `<button type="button" class="qk" data-k="${k}"><span class="qk-ic">${i}</span><b>${k}</b><small>${d}</small><i class="qk-go">Tulis sekarang →</i></button>`).join("")}</div>
    <ul class="trust"><li>🔒 Bisa anonim</li><li>⚡ Langsung via WhatsApp</li><li>🎯 Dibaca pengurus HMJTI</li></ul></div>`);
  qs.id = "mulai";
  hero.after(qs);

  // tautan navbar + footer menuju section "Hari ini, kamu mau menyampaikan apa?"
  const tn = $("#topnav"), burger = $("#mobileMenuBtn");
  const navLink = mk("a", "tl", "Mulai Aspirasi");
  navLink.href = "#mulai";
  $(".tl[href='#beranda']").after(navLink);
  navLink.addEventListener("click", () => { tn.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); });
  const fl = $(".footer-links a[href='#beranda']");
  if (fl) fl.parentElement.insertAdjacentHTML("afterend", '<li><a href="#mulai">Mulai Aspirasi</a></li>');
  // scrollspy untuk semua tautan navbar (termasuk yang baru)
  const spy2 = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) $$(".tl").forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$(".tl").forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy2.observe(s); });
  reveal($(".qk-head", qs));
  $$(".qk", qs).forEach((q, i) => { q.style.setProperty("--i", i); reveal(q); });
  $$(".qk", qs).forEach((q) => q.addEventListener("click", () => {
    const sel = $("#selectKategori"); sel.value = q.dataset.k; sel.classList.remove("is-invalid");
    $("#aspirasi").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setTimeout(() => $("#textareaAspirasi").focus({ preventScroll: true }), reduce ? 0 : 700);
  }));

  // FAQ
  const faqs = [
    ["Apakah aspirasi saya bisa dikirim secara anonim?", "Bisa. Aktifkan tombol “Kirim sebagai Anonim” dan nama serta NIM tidak ikut ditulis di pesan. Perlu diingat, nomor WhatsApp pengirim tetap terlihat oleh penerima."],
    ["Bagaimana aspirasi saya sampai ke pengurus?", "Setelah formulir dikirim, WhatsApp terbuka dengan pesan yang sudah terisi otomatis. Tekan tombol kirim di WhatsApp agar pesan diterima pengurus HMJTI."],
    ["Aspirasi apa saja yang bisa disampaikan?", "Saran, kritik, usulan program kerja, dan hal lain yang berkaitan dengan HMJTI, sarana jurusan, maupun kegiatan kemahasiswaan."],
    ["Berapa panjang aspirasi yang bisa ditulis?", "Minimal 10 dan maksimal 500 karakter. Sebutkan lokasi, mata kuliah, atau usulan solusi agar mudah ditindaklanjuti."],
    ["Bagaimana cara menghubungi HMJTI secara langsung?", "Lewat kanal resmi HMJTI di footer (TikTok, Instagram, YouTube), email hmjti@polije.ac.id, atau datang ke sekretariat di Gedung JTI."],
  ];
  const faq = mk("section", "sx b1", `<div class="container"><div class="sh"><h2>Pertanyaan yang Sering Diajukan</h2><p>Jawaban singkat seputar layanan aspirasi PENAJI.</p></div><div class="faq">${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div>`);
  faq.id = "faq";
  $(".cta-banner-section").before(faq);
  $(".sh", faq).classList.add("reveal"); reveal($(".sh", faq));
  $$("details", faq).forEach((d, i) => { d.style.setProperty("--i", i); reveal(d); });
  $$("details", faq).forEach((d) => d.addEventListener("toggle", () => { if (d.open) $$("details", faq).forEach((o) => { if (o !== d) o.open = false; }); }));

  // tilt 3D + spotlight kartu proker
  if (!reduce) {
    const g = $("#prokerGrid");
    g.addEventListener("mousemove", (e) => {
      const c = e.target.closest(".pc"); if (!c) return;
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
      c.style.setProperty("--ry", ((x / r.width) - .5) * 8 + "deg");
      c.style.setProperty("--rx", (.5 - (y / r.height)) * 8 + "deg");
    });
    g.addEventListener("mouseout", (e) => { const c = e.target.closest(".pc"); if (c) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); } });
  }

  // Highlight Proker: kartu sorotan yang lebih kaya
  const META = { "EPIM Expo": ["Keilmuan", "🏆", "Pameran karya"], "Art Of Manunggalan (AOM)": ["Perhubungan", "🎪", "Festival tahunan"] };
  const hl = $(".hl");
  if (hl) {
    const head = $(".hl-h", hl);
    head.innerHTML = `<div><span class="hl-live"><i></i>Sedang Disorot</span><h3>Highlight Proker HMJTI</h3></div><a href="#proker">Lihat semua →</a>`;
    $$(".hl-i", hl).forEach((a, n) => {
      const t = $("b", a)?.textContent || "", d = $("p", a)?.textContent || "";
      const [dept, ic, tag] = META[t] || ["HMJTI", "✨", "Program unggulan"];
      a.innerHTML = `<span class="hl-no">0${n + 1}</span><span class="hl-ic">${ic}</span>
        <span class="hl-body"><span class="hl-chips"><em>${dept}</em><em class="alt">${tag}</em></span><strong>${t}</strong><span class="hl-d">${d}</span></span>
        <span class="hl-arr" aria-hidden="true">→</span>`;
    });
    hl.insertAdjacentHTML("beforeend", `<p class="hl-foot">Klik untuk melihat seluruh program kerja tiap departemen.</p>`);
  }

  // Tombol Reset formulir + dialog konfirmasi
  const form = $("#aspirasiForm"), submitBtn = $("button[type=submit]", form);
  const actions = mk("div", "form-actions");
  const resetBtn = mk("button", "btn btn-reset btn-lg", `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.5 15a9 9 0 1 0 2.1-9.4L1 10"/></svg>Reset`);
  resetBtn.type = "button";
  submitBtn.before(actions); actions.append(resetBtn, submitBtn);

  const dlg = mk("div", "modal-backdrop hidden no-print", `<div class="modal-card success-modal-card" role="alertdialog" aria-modal="true" aria-labelledby="rstTitle" aria-describedby="rstDesc">
    <div class="success-icon-ring rst-ring"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <h3 id="rstTitle">Reset formulir?</h3>
    <p id="rstDesc">Semua isian yang sudah kamu tulis akan dihapus dan tidak bisa dikembalikan. Yakin ingin melanjutkan?</p>
    <div class="success-modal-actions"><button type="button" class="btn btn-glass" id="rstCancel">Batal</button><button type="button" class="btn btn-reset" id="rstOk">Ya, Reset</button></div></div>`);
  document.body.append(dlg);
  const openDlg = () => { dlg.classList.remove("hidden"); $("#rstCancel").focus(); };
  const closeDlg = () => { dlg.classList.add("hidden"); resetBtn.focus(); };
  resetBtn.addEventListener("click", openDlg);
  $("#rstCancel").addEventListener("click", closeDlg);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDlg(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dlg.classList.contains("hidden")) closeDlg(); });
  $("#rstOk").addEventListener("click", () => {
    form.reset();
    $("#anonToggle").dispatchEvent(new Event("change"));
    $$(".form-control", form).forEach((i) => i.classList.remove("is-invalid"));
    $$(".error-msg", form).forEach((s) => (s.textContent = ""));
    $("#charCounter").textContent = "0 / 500 karakter";
    dlg.classList.add("hidden");
    $("#inputNama").focus({ preventScroll: true });
  });

  // Tentang HMJTI: pindah ke bawah hero + tampilan Visi & Misi baru
  const profil = $("#profil");
  if (profil) {
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const vm = $(".vm", profil);
    const visi = esc($(".vcard p", vm)?.textContent.trim() || "");
    const misi = $$(".misi li", vm).map((li) => esc(li.textContent.trim()));
    const mt = [["🎓", "Kapasitas & Karakter"], ["🤝", "Kolaborasi & Transparansi"], ["🌱", "Pengabdian & Inovasi"]];
    vm.className = "vm2";
    vm.innerHTML = `<div class="vm-visi"><span class="vm-q" aria-hidden="true">“</span>
        <span class="vm-tag">🎯 Visi</span><p>${visi}</p>
        <p class="vm-motto">“Bersinergi dari Hati, Berdedikasi untuk TI”</p></div>
      <div class="vm-mh"><h3>Misi Kami</h3><i></i></div>
      <div class="vm-mg">${misi.map((t, n) => `<article class="vm-m"><span class="vm-n">0${n + 1}</span><span class="vm-ic">${(mt[n] || ["✨"])[0]}</span><h4>${(mt[n] || ["", "Misi " + (n + 1)])[1].replace("&", "&amp;")}</h4><p>${t}</p></article>`).join("")}</div>`;
    reveal($(".vm-visi", vm)); reveal($(".vm-mh", vm));
    $$(".vm-m", vm).forEach((m, n) => { m.style.setProperty("--i", n); reveal(m); });

    // pindah section + urutkan menu: Beranda, Tentang HMJTI, Mulai Aspirasi, ...
    hero.after(profil);
    const lb = $(".tl[href='#beranda']"), lp = $(".tl[href='#profil']"), lm = $(".tl[href='#mulai']");
    if (lp) { lb.after(lp); if (lm) lp.after(lm); }
    const fb = $(".footer-links a[href='#beranda']"), fp = $(".footer-links a[href='#profil']"), fm = $(".footer-links a[href='#mulai']");
    if (fb && fp) { fb.parentElement.after(fp.parentElement); if (fm) fp.parentElement.after(fm.parentElement); }
  }

  // Kalimat pengantar struktur organisasi: selalu tampil (desktop & HP)
  const introHTML = `Struktur organisasi HMJTI terdiri dari <strong>Badan Pengurus Harian (BPH)</strong> dan <strong>lima departemen</strong>: Administrasi, Keilmuan, Perhubungan, Kominfo, dan Kewirausahaan. BPH, yaitu ketua, wakil ketua, sekretaris, dan bendahara, mengarahkan jalannya organisasi. Setiap departemen dipimpin seorang kepala departemen yang bertanggung jawab merencanakan dan melaksanakan program kerja di bidangnya.`;
  const pf = $("#profil");
  if (pf) {
    // bersihkan kalimat lama (jika ada) agar tidak ganda / tidak ikut tersembunyi bersama petunjuk geser
    $$("p, div, span", pf).filter((el) => !el.children.length && /^Struktur organisasi HMJTI/.test(el.textContent.trim()) && !el.classList.contains("org-intro")).forEach((el) => {
      if (el.closest(".org-hint")) { const h = el.closest(".org-hint"); h.textContent = "Geser ke samping untuk melihat seluruh bagan."; }
      else el.remove();
    });
    $$(".org-intro", pf).forEach((el) => el.remove());
    const intro = mk("p", "org-intro in", introHTML);
    ($(".org-hint", pf) || $(".org-wrap", pf)).before(intro);
    // pastikan petunjuk geser hanya satu (hapus duplikat) dan hanya tampil di HP/tablet
    const HINT = "Geser ke samping untuk melihat seluruh bagan.";
    $$("p, div, span, small", pf).filter((el) => !el.children.length && el.textContent.trim() === HINT)
      .forEach((h, i) => { if (i) h.remove(); else h.classList.add("org-hint"); });
  }
});

/* Proker: slider otomatis + tombol */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#prokerGrid");
  if (!grid) return;

  const arrow = (points) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="${points}"/></svg>`;
  const ctl = document.createElement("div");
  ctl.className = "car-ctl";
  ctl.innerHTML = `<button type="button" class="car-btn" aria-label="Proker sebelumnya">${arrow("15 18 9 12 15 6")}</button>
    <button type="button" class="car-btn" aria-label="Proker berikutnya">${arrow("9 18 15 12 9 6")}</button>`;
  grid.after(ctl);

  const geser = (arah) => {
    const kartu = grid.firstElementChild;
    if (!kartu) return;
    const jarak = kartu.offsetWidth + 20; // 20 = jarak antarkartu
    const maks = grid.scrollWidth - grid.clientWidth;
    let tujuan = grid.scrollLeft + arah * jarak;
    if (arah > 0 && grid.scrollLeft >= maks - 5) tujuan = 0;   // dari akhir ke awal
    if (arah < 0 && grid.scrollLeft <= 5) tujuan = maks;       // dari awal ke akhir
    grid.scrollTo({ left: tujuan, behavior: "smooth" });
  };

  const [prev, next] = ctl.querySelectorAll("button");
  prev.addEventListener("click", () => geser(-1));
  next.addEventListener("click", () => geser(1));

  // geser otomatis tiap 3,5 detik, berhenti saat kartu disorot atau disentuh
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let jeda = false, terlihat = false;
    [grid, ctl].forEach((el) => {
      ["mouseenter", "focusin", "touchstart"].forEach((ev) => el.addEventListener(ev, () => (jeda = true), { passive: true }));
      ["mouseleave", "focusout", "touchend"].forEach((ev) => el.addEventListener(ev, () => (jeda = false)));
    });
    new IntersectionObserver(([e]) => (terlihat = e.isIntersecting)).observe(grid);
    setInterval(() => { if (!jeda && terlihat) geser(1); }, 3500);
  }

  // kembali ke awal saat filter departemen diganti
  new MutationObserver(() => (grid.scrollLeft = 0)).observe(grid, { childList: true });
});

/* FAQ: kartu bantuan di kolom kanan */
document.addEventListener("DOMContentLoaded", () => {
  const faq = document.querySelector("#faq .faq");
  if (!faq) return;

  const wrap = document.createElement("div");
  wrap.className = "faq-layout";
  faq.before(wrap);

  const bantuan = document.createElement("aside");
  bantuan.className = "faq-help";
  bantuan.innerHTML = `<span class="faq-help-ic" aria-hidden="true">💬</span>
    <h3>Masih punya pertanyaan?</h3>
    <p>Sampaikan lewat formulir aspirasi atau hubungi pengurus HMJTI melalui kanal resmi.</p>
    <a class="btn btn-white btn-block" href="#aspirasi">Tulis Aspirasi</a>
    <a class="faq-help-link" href="mailto:hmjti@polije.ac.id">✉️ hmjti@polije.ac.id</a>
    <a class="faq-help-link" href="https://www.instagram.com/hmjti_polije" target="_blank" rel="noopener noreferrer">📷 @hmjti_polije</a>`;

  wrap.append(faq, bantuan);
});

/* Kartu bantuan FAQ: pakai ikon dari footer */
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".faq-help-link");
  const ikon = [".kn-ml svg", ".kn-ig svg"]; // urutan: email, Instagram

  links.forEach((link, i) => {
    const asal = document.querySelector(ikon[i]);
    if (!asal) return;
    const teks = i === 0 ? "hmjti@polije.ac.id" : "@hmjti_polije";
    link.textContent = teks;          // menghapus emoji lama
    link.prepend(asal.cloneNode(true));
  });
});

/* Mulai Aspirasi: emoji diganti ikon garis satu warna */
document.addEventListener("DOMContentLoaded", () => {
  const svg = (isi) => `<svg class="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;

  // urutan: Saran, Kritik, Usulan Program Kerja, Lainnya
  const kartu = [
    '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
    '<path d="M3 11l18-6v14L3 13z"/><path d="M7 14v4a2 2 0 0 0 4 0v-2.7"/>',
    '<path d="M12 15l-3-3c1-5 5-9 12-9 0 7-4 11-9 12z"/><path d="M9 12H4l3-4h4M12 15v5l4-3v-4M5 16l-2 5 5-2"/>',
    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  ];
  document.querySelectorAll("#mulai .qk-ic").forEach((el, i) => {
    if (kartu[i]) el.innerHTML = svg(kartu[i]);
  });

  // urutan: Bisa anonim, WhatsApp, Dibaca pengurus
  const info = [
    '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    '<path d="M13 2L4 14h7l-1 8 10-12h-7z"/>',
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  ];
  document.querySelectorAll("#mulai .trust li").forEach((li, i) => {
    if (!info[i]) return;
    li.textContent = li.textContent.replace(/^[^A-Za-z]+/, ""); // buang emoji lama
    li.insertAdjacentHTML("afterbegin", svg(info[i]));
  });
});

/* Visi & Misi: emoji diganti ikon garis satu warna */
document.addEventListener("DOMContentLoaded", () => {
  const svg = (isi) => `<svg class="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${isi}</svg>`;

  // Visi: ikon target
  const visi = document.querySelector("#profil .vm-tag");
  if (visi) {
    visi.innerHTML = svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>') + "Visi";
  }

  // Misi: topi wisuda, kolaborasi (orang), tunas
  const misi = [
    '<path d="M22 9L12 4 2 9l10 5 10-5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
    '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 4a4 4 0 0 1 0 8M22 21v-2a5 5 0 0 0-3-4.6"/>',
    '<path d="M12 21v-9M5 21h14"/><path d="M12 12C12 8 9 6 4 6c0 4 3 6 8 6zM12 12c0-5 3-8 8-8 0 5-3 8-8 8z"/>',
  ];
  document.querySelectorAll("#profil .vm-ic").forEach((el, i) => {
    if (misi[i]) el.innerHTML = svg(misi[i]);
  });
});

/* Aspirasi: kartu tips di bawah kategori */
document.addEventListener("DOMContentLoaded", () => {
  const side = document.querySelector("#aspirasi .asp-side");
  if (!side || side.querySelector(".tips-card")) return; // cegah kartu ganda

  side.insertAdjacentHTML("beforeend", `
    <div class="card tips-card">
      <h3>Tips menulis aspirasi</h3>
      <ul class="tips-list">
        <li><strong>Jelas:</strong> sebutkan masalah, tempat, dan waktunya.</li>
        <li><strong>Sopan:</strong> kritik masalahnya, bukan orangnya.</li>
        <li><strong>Solutif:</strong> sertakan usulan penyelesaian.</li>
      </ul>
      <p class="tips-contoh"><b>Contoh:</b> "Informasi kegiatan sering terlambat. Mohon diumumkan di Instagram paling lambat seminggu sebelumnya."</p>
    </div>`);
});

/* Proker: kartu ringkasan di kanan judul */
window.addEventListener("load", () => {
  const judul = document.querySelector("#proker .sh");
  const kategori = [...document.querySelectorAll("#prokerGrid .pc-cat")].map((el) => el.textContent.trim());
  if (!judul || !kategori.length) return;

  const jumlah = {};
  kategori.forEach((k) => (jumlah[k] = (jumlah[k] || 0) + 1));

  const wrap = document.createElement("div");
  wrap.className = "proker-head";
  judul.before(wrap);

  const ringkas = document.createElement("aside");
  ringkas.className = "proker-stat";
  ringkas.innerHTML = `
    <div class="ps-total"><b>${kategori.length}</b><span>Program kerja</span></div>
    <ul>${Object.entries(jumlah).map(([nama, n]) => `<li><span>${nama}</span><b>${n}</b></li>`).join("")}</ul>`;

  wrap.append(judul, ringkas);
});
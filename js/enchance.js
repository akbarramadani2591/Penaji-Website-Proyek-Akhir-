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
    hl.insertAdjacentHTML("beforeend", `<p class="hl-foot">Geser ke bawah untuk melihat seluruh program kerja tiap departemen.</p>`);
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
        <div class="vm-motto"><span>Bersinergi Dari Hati</span><span>Berdedikasi untuk TI</span></div></div>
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
// Growth Prompt Studio - Cloudflare Worker + D1
const FREE_LIMIT = 5; // jumlah generate gratis per akun
const G=[
["Riset & Strategi","5 Level Market Research","Dari kebutuhan permukaan sampai motivasi terdalam pelanggan","analis riset pasar untuk UMKM Indonesia","Lakukan riset pasar bertingkat dalam 5 level. Level 1: siapa pasar yang membeli dan seberapa besar. Level 2: masalah nyata yang mereka rasakan. Level 3: solusi yang sudah mereka coba dan kenapa kurang memuaskan. Level 4: keberatan dan rasa takut sebelum membeli. Level 5: motivasi dan keinginan terdalam yang mendorong keputusan beli. Di akhir, rangkum 5 insight paling berguna dan 5 ide konten dari insight tersebut.","Tiap level punya judul, 4-6 poin, dan contoh kalimat asli yang mungkin diucapkan pelanggan."],
["Riset & Strategi","Analisis Kompetitor","Peta pesaing, celah, dan posisi unik","konsultan strategi marketing","Petakan 5 jenis pesaing (langsung dan tidak langsung) untuk produk ini. Untuk tiap pesaing jelaskan cara mereka menjual, kelebihan, kelemahan, dan celah yang bisa dimanfaatkan. Tutup dengan 3 pilihan posisi unik (positioning) yang bisa dipakai usaha saya.","Tabel ringkas, lalu rekomendasi positioning beserta alasannya."],
["Riset & Strategi","Persona Pelanggan","3 profil pelanggan lengkap","peneliti perilaku konsumen","Buat 3 persona pelanggan ideal. Untuk tiap persona: gambaran singkat, rutinitas harian, masalah utama, alasan membeli, keberatan, tempat mereka mencari informasi, dan kata-kata yang mereka pakai sehari-hari.","Satu bagian per persona, bahasa sederhana."],
["Copywriting","Caption & Hook","Pembuka yang menahan orang berhenti scroll","copywriter media sosial","Tulis 10 hook pembuka dan 5 caption lengkap untuk produk ini. Gunakan gaya yang berbeda-beda: pertanyaan, cerita singkat, angka, kontras, dan testimoni. Setiap caption diakhiri ajakan bertindak yang jelas.","Daftar bernomor. Caption maksimal 120 kata dan boleh memakai emoji secukupnya."],
["Copywriting","Headline & CTA","Judul dan tombol ajakan beragam","copywriter direct response","Buat 15 headline dan 10 kalimat ajakan (CTA) untuk produk ini. Kelompokkan headline berdasarkan sudutnya: manfaat, masalah, rasa penasaran, bukti, dan urgensi yang jujur.","Dua daftar: headline per kelompok, lalu CTA."],
["Copywriting","Sales Copy (Masalah-Solusi)","Naskah jualan panjang yang runtut","copywriter penjualan","Tulis naskah jualan dengan alur: masalah, perburuk masalah, solusi, bukti, penawaran, penutup. Jangan membuat klaim yang tidak bisa dibuktikan. Tandai bagian yang perlu saya isi dengan data asli, misalnya testimoni.","Naskah utuh 250-400 kata, paragraf pendek."],
["Video","Script Reels / TikTok","Naskah video pendek 15-45 detik","penulis naskah video pendek","Buat 3 naskah video vertikal berdurasi 15-45 detik. Tiap naskah berisi: hook 3 detik pertama, isi per adegan, teks di layar, narasi, dan penutup dengan ajakan. Sertakan saran visual yang mudah diambil dengan HP.","Tabel adegan: waktu, visual, narasi, teks layar."],
["Video","Script UGC","Gaya ulasan pelanggan yang natural","kreator konten UGC","Tulis 3 naskah video gaya UGC seolah pelanggan nyata bercerita memakai produk ini. Bahasa harus natural dan tidak terdengar seperti iklan. Sertakan arahan ekspresi dan sudut pengambilan gambar.","Naskah per video dengan catatan arahan di tanda kurung."],
["Video","Storytelling Brand","Cerita di balik usaha","penulis cerita brand","Susun cerita singkat tentang awal mula usaha ini, masalah yang ingin diselesaikan, dan nilai yang dipegang. Buat dalam 3 versi: untuk video 60 detik, untuk postingan panjang, dan untuk halaman Tentang Kami. Beri tanda bagian yang harus saya isi dengan fakta asli.","Tiga versi, tiap versi diberi judul."],
["Visual","Poster Promo","Prompt gambar untuk poster","art director","Tulis 3 prompt gambar bahasa Inggris untuk poster promo produk ini yang bisa dipakai di generator gambar AI. Tiap prompt menjelaskan subjek, komposisi, gaya, warna, pencahayaan, ruang kosong untuk teks, dan rasio. Tambahkan juga teks yang sebaiknya ditaruh di poster (bahasa Indonesia).","Prompt bahasa Inggris, lalu usulan teks poster bahasa Indonesia."],
["Visual","Foto Produk","Prompt foto produk bergaya studio","fotografer produk","Tulis 5 prompt gambar bahasa Inggris untuk foto produk dengan latar dan suasana berbeda: studio bersih, gaya hidup, flat lay, close-up tekstur, dan momen penggunaan. Sebutkan sudut kamera, lensa, pencahayaan, dan properti.","Daftar 5 prompt, tiap prompt satu paragraf."],
["Visual","Visual Iklan","Konsep gambar untuk iklan berbayar","art director iklan digital","Buat 4 konsep visual iklan untuk produk ini, masing-masing dengan ide utama, deskripsi gambar, teks singkat pada gambar, dan prompt gambar bahasa Inggris untuk membuatnya.","Per konsep: ide, deskripsi, teks gambar, prompt."],
["Media Sosial","Ide Konten 30 Hari","Daftar ide konten satu bulan","content strategist","Buat 30 ide konten untuk satu bulan. Bagi ke dalam 5 pilar konten: edukasi, bukti, di balik layar, hiburan, dan penawaran. Tiap ide berisi judul, format (foto, carousel, video), dan satu kalimat arahan isi.","Tabel 30 baris: hari, pilar, judul, format, arahan."],
["Media Sosial","Kalender Konten Mingguan","Jadwal posting satu minggu","social media manager","Susun kalender konten 7 hari untuk produk ini, berisi platform, jam posting yang disarankan, topik, format, caption singkat, dan tujuan tiap posting (kenalan, percaya, atau beli).","Tabel per hari."],
["Media Sosial","Carousel Edukasi","Isi slide untuk carousel","desainer konten edukasi","Buat 3 carousel 7 slide tentang topik yang berguna bagi calon pelanggan produk ini. Slide 1 adalah judul yang memancing, slide 2-6 isi, slide 7 ajakan. Tiap slide maksimal 25 kata.","Per carousel: judul, lalu teks slide 1 sampai 7."],
["Iklan","Angle & Hook Iklan","Sudut pendekatan iklan yang berbeda","media buyer kreatif","Temukan 8 sudut iklan berbeda untuk produk ini dan tulis 2 hook untuk tiap sudut. Jelaskan sudut itu cocok untuk calon pelanggan yang mana (belum kenal, sudah tahu, atau hampir beli).","Daftar sudut dengan alasan singkat."],
["Iklan","Ad Copy Meta Ads","Teks iklan Facebook dan Instagram","copywriter iklan berbayar","Tulis 4 versi teks iklan Facebook/Instagram: teks utama, judul, dan deskripsi. Panjang teks utama bervariasi (pendek, sedang, panjang). Patuhi aturan iklan: tanpa klaim berlebihan dan tanpa janji hasil pasti.","Per versi: teks utama, judul, deskripsi."],
["Iklan","Variasi Uji A/B","Rencana uji iklan","analis performa iklan","Rancang rencana uji A/B untuk iklan produk ini: 3 variabel yang diuji (hook, visual, penawaran), 2-3 varian tiap variabel, metrik yang dipantau, dan cara membaca hasilnya untuk anggaran kecil.","Tabel rencana lalu panduan membaca hasil."],
["Halaman Jualan","Struktur Sales Page","Kerangka halaman jualan","spesialis halaman penjualan","Rancang kerangka halaman jualan untuk produk ini, bagian demi bagian, dari hero hingga FAQ. Untuk tiap bagian tulis tujuan, judul usulan, dan isi singkat. Sertakan 8 pertanyaan yang sering diajukan beserta jawabannya.","Daftar bagian berurutan."],
["Halaman Jualan","Landing Page HTML","Kode satu halaman siap pakai","web developer front-end","Buatkan satu file HTML landing page lengkap (CSS di dalam file, tanpa library) untuk produk ini, nyaman dibuka di HP. Isi: hero, manfaat, cara pesan, testimoni (placeholder), FAQ, dan tombol WhatsApp. Gunakan teks bahasa Indonesia yang sudah jadi, bukan lorem ipsum.","Kode HTML utuh dalam satu blok."],
["WhatsApp","Skrip Closing Chat","Alur chat dari tanya sampai bayar","admin penjualan WhatsApp","Tulis alur percakapan WhatsApp untuk calon pembeli: sapaan, gali kebutuhan, tawarkan produk, tangani 5 keberatan umum (harga, ragu kualitas, ongkir, waktu, bandingkan toko lain), ajakan order, dan konfirmasi pembayaran. Bahasa singkat dan ramah.","Template pesan siap salin dengan [nama] dan [produk] sebagai variabel."],
["WhatsApp","Follow-up Pelanggan","Pesan lanjutan yang tidak memaksa","admin layanan pelanggan","Buat 6 pesan follow-up: belum balas, sudah tanya harga tapi diam, sudah order belum bayar, setelah barang sampai, minta testimoni, dan ajak beli lagi. Tiap pesan maksimal 50 kata.","Daftar pesan dengan keterangan kapan dikirim."],
["WhatsApp","Format Order","Template form pemesanan","admin penjualan","Buat template format pemesanan yang mudah diisi pelanggan lewat WhatsApp, plus pesan balasan konfirmasi order, pesan penagihan, dan pesan resi pengiriman.","Empat template siap salin."],
["Marketplace","Judul & Deskripsi Produk","Teks listing Shopee, Tokopedia, dan sejenisnya","spesialis listing marketplace","Tulis 5 judul produk (maksimal 100 karakter, kata kunci di depan) dan 1 deskripsi lengkap yang rapi: manfaat, spesifikasi, isi paket, cara pakai, dan catatan penting. Tambahkan 15 kata kunci pencarian yang relevan.","Judul bernomor, deskripsi, lalu daftar kata kunci."],
["Marketplace","Selling Point","Alasan membeli yang jelas","product marketer","Gali 10 selling point produk ini. Ubah tiap fitur menjadi manfaat yang dirasakan pelanggan, lalu tulis satu kalimat pendek yang bisa dipakai di gambar produk.","Tabel: fitur, manfaat, kalimat pendek."]
];
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json","cache-control":"no-store"}});
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
const enc=s=>new TextEncoder().encode(s);
async function hashPw(pw,salt){
  const k=await crypto.subtle.importKey("raw",enc(pw),"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc(salt),iterations:100000},k,256));
}
async function newSession(env,uid){
  const t=crypto.randomUUID().replace(/-/g,"")+crypto.randomUUID().replace(/-/g,"");
  await env.DB.prepare("INSERT INTO sessions(token,user_id,created_at) VALUES(?,?,?)").bind(t,uid,Date.now()).run();
  return t;
}
const bearer=r=>(r.headers.get("authorization")||"").replace(/^Bearer /,"");
async function authUser(req,env){
  const t=bearer(req); if(!t) return null;
  return await env.DB.prepare("SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.created_at>?").bind(t,Date.now()-30*864e5).first();
}
const pub=u=>({email:u.email,plan:u.plan,used:u.used,limit:FREE_LIMIT});
function build(g,v){
  return "Peran: Kamu adalah "+g[3]+" yang berpengalaman membantu usaha kecil di Indonesia.\n\n"+
  "DATA USAHA\n- Produk/ide: "+v.p+"\n- Target pelanggan: "+(v.a||"belum ditentukan, usulkan 3 kemungkinan dan pilih yang paling masuk akal")+
  "\n- Keunggulan/promo: "+(v.u||"belum diisi, gali dari informasi produk")+"\n- Nada bahasa: "+v.t+
  "\n\nTUGAS\n"+g[4]+"\n\nFORMAT HASIL\n"+g[5]+
  "\n\nATURAN\n- Gunakan bahasa Indonesia yang natural.\n- Jangan mengarang data, harga, atau testimoni. Beri tanda [ISI SENDIRI] bila butuh data dari saya.\n- Jika informasi di atas kurang, ajukan maksimal 3 pertanyaan di awal, lalu tetap berikan draf terbaikmu.";
}
async function admin(req,env,p){
  if(!env.ADMIN_KEY||req.headers.get("x-admin-key")!==env.ADMIN_KEY) return J({error:"Kunci admin salah."},401);
  if(p==="/api/admin/users"){
    const r=await env.DB.prepare("SELECT email,plan,used,created_at FROM users ORDER BY id DESC LIMIT 200").all();
    return J(r.results);
  }
  if(p==="/api/admin/set"&&req.method==="POST"){
    const b=await req.json().catch(()=>({}));
    const plan=b.plan==="premium"?"premium":"free";
    const r=await env.DB.prepare("UPDATE users SET plan=? WHERE email=?").bind(plan,String(b.email||"").trim().toLowerCase()).run();
    return r.meta.changes?J({ok:true}):J({error:"Email tidak ditemukan."},404);
  }
  return J({error:"Tidak ditemukan"},404);
}
export default{async fetch(req,env){
  const p=new URL(req.url).pathname;
  if(!p.startsWith("/api/")) return env.ASSETS?env.ASSETS.fetch(req):new Response("Not found",{status:404});
  try{
    if(p==="/api/catalog") return J(G.map((g,i)=>({id:i,c:g[0],n:g[1],d:g[2]})));
    if(p.startsWith("/api/admin/")) return await admin(req,env,p);
    if(p==="/api/me"){
      const u=await authUser(req,env);
      return u?J(pub(u)):J({error:"Belum masuk."},401);
    }
    if(req.method!=="POST") return J({error:"Metode tidak didukung"},405);
    if(p==="/api/logout"){
      await env.DB.prepare("DELETE FROM sessions WHERE token=?").bind(bearer(req)).run();
      return J({ok:true});
    }
    if(p==="/api/register"||p==="/api/login"){
      const b=await req.json().catch(()=>({}));
      const email=String(b.email||"").trim().toLowerCase(), pw=String(b.password||"");
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>120) return J({error:"Format email tidak valid."},400);
      if(pw.length<6||pw.length>100) return J({error:"Password minimal 6 karakter."},400);
      if(p==="/api/register"){
        const ip=req.headers.get("CF-Connecting-IP")||"";
        const c=await env.DB.prepare("SELECT COUNT(*) n FROM users WHERE ip=? AND created_at>?").bind(ip,Date.now()-864e5).first();
        if(ip&&c.n>=3) return J({error:"Terlalu banyak pendaftaran dari jaringan ini. Coba lagi besok."},429);
        const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
        const h=await hashPw(pw,salt);
        try{
          const r=await env.DB.prepare("INSERT INTO users(email,salt,hash,ip,created_at) VALUES(?,?,?,?,?)").bind(email,salt,h,ip,Date.now()).run();
          return J({token:await newSession(env,r.meta.last_row_id)});
        }catch(e){return J({error:"Email sudah terdaftar. Silakan masuk."},409)}
      }
      const u=await env.DB.prepare("SELECT * FROM users WHERE email=?").bind(email).first();
      if(!u||await hashPw(pw,u.salt)!==u.hash) return J({error:"Email atau password salah."},401);
      return J({token:await newSession(env,u.id)});
    }
    if(p==="/api/generate"){
      const u=await authUser(req,env);
      if(!u) return J({error:"Sesi berakhir, silakan masuk lagi."},401);
      const b=await req.json().catch(()=>({}));
      const g=G[Number(b.id)], pr=String(b.p||"").trim().slice(0,200);
      if(!g||!pr) return J({error:"Data tidak lengkap."},400);
      const v={p:pr,a:String(b.a||"").trim().slice(0,200),u:String(b.u||"").trim().slice(0,500),t:String(b.t||"Santai dan akrab").slice(0,60)};
      const prem=u.plan==="premium";
      const r=prem
        ?await env.DB.prepare("UPDATE users SET used=used+1 WHERE id=?").bind(u.id).run()
        :await env.DB.prepare("UPDATE users SET used=used+1 WHERE id=? AND used<?").bind(u.id,FREE_LIMIT).run();
      if(!r.meta.changes) return J({error:"quota"},402);
      return J({text:build(g,v),used:u.used+1,limit:FREE_LIMIT,plan:u.plan});
    }
    return J({error:"Tidak ditemukan"},404);
  }catch(e){return J({error:"Terjadi kesalahan server."},500)}
}};

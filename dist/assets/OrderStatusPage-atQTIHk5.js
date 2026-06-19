import{W as M,V as H,D as c,y as e,C as U,w as S,i as P}from"./index-DSikBYkz.js";import{C as Y}from"./clock-BFwUmd3h.js";import{C as B,P as _}from"./printer-DYWcuo1R.js";import{R as J,U as W}from"./utensils-BITl35N5.js";const F=()=>{var j,N,v;const{tenantId:$,tableToken:E,orderId:x}=M(),I=H(),[t,h]=c.useState(null),[D,b]=c.useState(!0),[f,R]=c.useState(""),[A,g]=c.useState(!1),C=async()=>{var a;try{let s="NEXA ORDER",l="",d="";try{const n=await P.get("/dashboard/profile");n.data&&(s=n.data.name||"NEXA ORDER",l=n.data.address||"",d=n.data.phone||"")}catch(n){console.error("Gagal memuat profil toko untuk struk:",n)}const i=window.open("","_blank","width=600,height=600");if(!i){alert("Gagal membuka jendela cetak. Pastikan pop-up blocker dinonaktifkan.");return}const r=t.total/1.1,o=t.total-r,p=t.items.map(n=>{var y,k;let w=[];try{n.toppings&&(w=JSON.parse(n.toppings))}catch{}const T=w.map(u=>`
          <div class="addon-item">+ ${u.name} (Rp ${u.price.toLocaleString("id-ID")})</div>
        `).join(""),G=n.note?`<div class="note-item">Catatan: "${n.note}"</div>`:"";return`
          <tr>
            <td colspan="3" class="bold" style="padding-top: 5px;">${((y=n.product)==null?void 0:y.name)||"Produk"}</td>
          </tr>
          <tr>
            <td>${n.quantity} x Rp ${(((k=n.product)==null?void 0:k.price)||0).toLocaleString("id-ID")}</td>
            <td class="text-right"></td>
            <td class="text-right bold">Rp ${n.subtotal.toLocaleString("id-ID")}</td>
          </tr>
          ${T}
          ${G}
        `}).join(""),L=t.table?`Meja: ${t.table.number}`:"Tipe: Takeaway",z=`
        <html>
        <head>
          <title>Struk #${t.id}</title>
          <style>
            @page { size: 80mm auto; margin: 0; }
            body {
              font-family: 'Courier New', Courier, monospace;
              font-size: 11px;
              line-height: 1.4;
              color: #000;
              margin: 8px;
              width: 70mm;
            }
            .text-center { text-align: center; }
            .text-right { text-align: right; }
            .bold { font-weight: bold; }
            .divider { border-top: 1px dashed #000; margin: 6px 0; }
            .header { margin-bottom: 12px; }
            .header h2 { margin: 0 0 3px 0; font-size: 14px; text-transform: uppercase; }
            .header p { margin: 0; font-size: 9px; }
            .info-table { width: 100%; font-size: 10px; margin-bottom: 8px; }
            .items-table { width: 100%; font-size: 10px; border-collapse: collapse; }
            .addon-item { font-size: 9px; padding-left: 8px; font-style: italic; }
            .note-item { font-size: 9px; padding-left: 8px; font-style: italic; color: #555; }
            .total-section { margin-top: 6px; }
            .total-row { display: flex; justify-content: space-between; font-size: 10px; padding: 1px 0; }
            .total-row.grand-total { font-size: 11px; font-weight: bold; border-top: 1px dashed #000; padding-top: 4px; margin-top: 4px; }
            .footer { margin-top: 15px; font-size: 9px; }
          </style>
        </head>
        <body>
          <div class="header text-center">
            <h2>${s}</h2>
            ${l?`<p>${l}</p>`:""}
            ${d?`<p>Telp: ${d}</p>`:""}
          </div>
          
          <div class="divider"></div>
          
          <table class="info-table">
            <tr><td>No. Order:</td><td class="text-right bold">#${t.id}</td></tr>
            <tr><td>Tanggal:</td><td class="text-right">${new Date(t.createdAt).toLocaleString("id-ID")}</td></tr>
            <tr><td>Pelanggan:</td><td class="text-right">${t.customerName||"Tamu"}</td></tr>
            <tr><td>Layanan:</td><td class="text-right bold">${L}</td></tr>
            <tr><td>Metode:</td><td class="text-right">${((a=t.payment)==null?void 0:a.method)||"BELUM BAYAR"}</td></tr>
          </table>
          
          <div class="divider"></div>
          
          <table class="items-table">
            ${p}
          </table>
          
          <div class="divider"></div>
          
          <div class="total-section">
            <div class="total-row">
              <span>Subtotal</span>
              <span>Rp ${Math.round(r).toLocaleString("id-ID")}</span>
            </div>
            <div class="total-row">
              <span>Pajak (10%)</span>
              <span>Rp ${Math.round(o).toLocaleString("id-ID")}</span>
            </div>
            <div class="total-row grand-total">
              <span>TOTAL</span>
              <span>Rp ${(t.total||0).toLocaleString("id-ID")}</span>
            </div>
          </div>
          
          <div class="divider"></div>
          
          <div class="footer text-center">
            <p>Terima kasih atas kunjungan Anda!</p>
            <p>Powered by NexaOrder</p>
          </div>
          
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            };
          <\/script>
        </body>
        </html>
      `;i.document.write(z),i.document.close()}catch(s){console.error("Gagal mencetak struk belanja:",s)}};if((j=t==null?void 0:t.table)!=null&&j.number&&(t.table.number.toLowerCase().includes("meja")?t.table.number:`${t.table.number}`),c.useEffect(()=>{g(!0)},[]),c.useEffect(()=>{let a=null,s=null;const l=async()=>{try{const r=await P.get(`/orders/${x}`);h(r.data),b(!1),(r.data.status==="PAID"||r.data.status==="CANCELLED")&&(a&&a.close(),s&&clearInterval(s))}catch(r){console.error("Gagal mengambil status order:",r),R("Gagal mengambil status order"),b(!1)}};l();const i=`http://localhost:5000/api/sse?orderId=${x}`;try{a=new EventSource(i),a.onmessage=r=>{try{const o=JSON.parse(r.data);if(o.event==="order-updated"&&o.data){const p=o.data;h(p),(p.status==="PAID"||p.status==="CANCELLED")&&(a&&a.close(),s&&clearInterval(s))}}catch(o){console.error("Error parsing SSE message in OrderStatusPage:",o)}},a.onerror=()=>{console.warn("Koneksi SSE terputus di OrderStatusPage. Mengaktifkan fallback polling..."),s||(s=setInterval(l,5e3))}}catch(r){console.error("Browser tidak mendukung EventSource atau setup gagal. Mengaktifkan polling...",r),s=setInterval(l,5e3)}return()=>{a&&a.close(),s&&clearInterval(s)}},[x]),D)return e.jsx("div",{className:"flex items-center justify-center min-h-screen",children:e.jsx("p",{children:"Loading..."})});if(f)return e.jsx("div",{className:"flex items-center justify-center min-h-screen",children:e.jsx("p",{children:f})});const O=()=>{g(!1),setTimeout(()=>{I(`/m/${$}/${E}`)},300)},m=a=>{const s=["PENDING","PROCESS","READY","PAID"],l=s.indexOf(t==null?void 0:t.status),d=s.indexOf(a);return d<l?"bg-brand-success text-white border-brand-success":d===l?"bg-white text-brand-secondary border-brand-secondary ring-4 ring-brand-secondary/30 shadow-lg scale-110":"bg-white text-slate-300 border-slate-200"};return e.jsxs("div",{className:`min-h-screen bg-brand-background flex flex-col h-screen overflow-hidden fixed inset-0 z-50 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${A?"translate-y-0":"translate-y-full"}`,children:[e.jsx("div",{className:"bg-brand-primary text-white p-4 text-center shrink-0",children:e.jsx("h1",{className:"text-lg font-bold",children:"Status Pesanan"})}),e.jsx("div",{className:"flex-1 overflow-y-auto pb-32",children:e.jsxs("div",{className:"w-full max-w-xl mx-auto p-4 md:p-6 space-y-6",children:[e.jsxs("div",{className:"bg-white rounded-3xl p-8 shadow-sm border border-slate-100 text-center",children:[e.jsx("p",{className:"text-slate-500 font-medium mb-2",children:"Nomor Antrean Anda"}),e.jsx("h1",{className:"text-6xl font-black text-brand-primary tracking-tighter mb-4",children:x}),e.jsxs("div",{className:"relative mt-8 px-6",children:[e.jsx("div",{className:"absolute top-6 left-[15%] right-[15%] h-1.5 bg-slate-100 -translate-y-1/2 z-0 rounded-full overflow-hidden",children:e.jsx("div",{className:"absolute top-0 left-0 bottom-0 bg-brand-success transition-all duration-1000 rounded-full",style:{width:(t==null?void 0:t.status)==="PENDING"?"0%":(t==null?void 0:t.status)==="PROCESS"?"50%":"100%"}})}),e.jsxs("div",{className:"relative z-10 flex justify-between",children:[e.jsxs("div",{className:"flex flex-col items-center gap-3",children:[e.jsx("div",{className:`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 relative z-10 ${m("PENDING")}`,children:e.jsx(Y,{className:"w-5 h-5"})}),e.jsx("span",{className:`text-[10px] font-bold uppercase tracking-wider ${(t==null?void 0:t.status)==="PENDING"?"text-brand-secondary":"text-slate-600"}`,children:"Diterima"})]}),e.jsxs("div",{className:"flex flex-col items-center gap-3",children:[e.jsx("div",{className:`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 relative z-10 ${m("PROCESS")}`,children:e.jsx(B,{className:"w-5 h-5"})}),e.jsx("span",{className:`text-[10px] font-bold uppercase tracking-wider ${(t==null?void 0:t.status)==="PROCESS"?"text-brand-secondary":"text-slate-600"}`,children:"Diproses"})]}),e.jsxs("div",{className:"flex flex-col items-center gap-3",children:[e.jsx("div",{className:`w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 relative z-10 ${m((t==null?void 0:t.status)==="PAID"?"PAID":"READY")}`,children:e.jsx(U,{className:"w-6 h-6"})}),e.jsx("span",{className:`text-[10px] font-bold uppercase tracking-wider ${(t==null?void 0:t.status)==="READY"||(t==null?void 0:t.status)==="PAID"?"text-brand-success":"text-slate-600"}`,children:"Selesai"})]})]})]}),e.jsxs("div",{className:"mt-8 p-4 bg-slate-50 rounded-2xl border border-slate-100",children:[e.jsxs("p",{className:"font-bold text-slate-800",children:[(t==null?void 0:t.status)==="PENDING"&&"Pesanan diterima, menunggu konfirmasi",(t==null?void 0:t.status)==="PROCESS"&&"Pesanan sedang diproses",((t==null?void 0:t.status)==="READY"||(t==null?void 0:t.status)==="PAID")&&"Pesanan selesai, silakan ambil"]}),e.jsx("p",{className:"text-xs text-slate-500 mt-1",children:(t==null?void 0:t.status)==="READY"||(t==null?void 0:t.status)==="PAID"?"Silakan ambil pesanan Anda.":"Harap tunggu dulu ya."})]})]}),e.jsxs("div",{className:"bg-white rounded-3xl p-6 shadow-sm border border-slate-100",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-6 border-b border-slate-100 pb-4",children:[e.jsx(J,{className:"w-5 h-5 text-brand-primary"}),e.jsx("h2",{className:"font-bold text-slate-800",children:"Rincian Pesanan"})]}),e.jsxs("div",{className:"space-y-4 mb-6",children:[e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-slate-500",children:"Nama Pemesan"}),e.jsx("span",{className:"font-bold text-slate-800",children:(t==null?void 0:t.customerName)||"Tamu"})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-slate-500",children:"No. WhatsApp"}),e.jsx("span",{className:"font-bold text-slate-800",children:(t==null?void 0:t.phone)||"-"})]}),e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsx("span",{className:"text-slate-500",children:"Metode Bayar"}),e.jsx("span",{className:"font-bold text-brand-primary",children:((N=t==null?void 0:t.payment)==null?void 0:N.method)||"-"})]})]}),e.jsx("div",{className:"border-t border-dashed border-slate-200 pt-4 space-y-3",children:(v=t==null?void 0:t.items)==null?void 0:v.map((a,s)=>{var d;let l=[];try{a.toppings&&(l=JSON.parse(a.toppings))}catch(i){console.error("Error parsing toppings",i)}return e.jsxs("div",{className:"flex justify-between text-sm",children:[e.jsxs("div",{className:"flex-1",children:[e.jsxs("p",{className:"font-bold text-slate-700",children:[a.quantity,"x ",((d=a.product)==null?void 0:d.name)||"Produk dihapus"]}),l.length>0&&e.jsx("div",{className:"mt-1 space-y-0.5 pl-4",children:l.map((i,r)=>e.jsxs("p",{className:"text-xs text-slate-500",children:["- ",i.name," ",i.price>0?`(+Rp ${i.price.toLocaleString("id-ID")})`:""]},r))}),a.note&&e.jsxs("p",{className:"text-[10px] text-slate-400 italic mt-1",children:["Catatan: ",a.note]})]}),e.jsx("span",{className:"font-bold text-slate-800",children:S(a.subtotal)})]},s)})}),e.jsxs("div",{className:"border-t border-slate-200 mt-4 pt-4 flex justify-between items-center",children:[e.jsx("span",{className:"font-bold text-slate-800",children:"Total Harga"}),e.jsx("span",{className:"text-xl font-black text-brand-primary",children:S((t==null?void 0:t.total)||0)})]}),(t==null?void 0:t.payment)&&e.jsxs("button",{onClick:C,className:"mt-5 w-full py-3 px-4 border-2 border-brand-primary text-brand-primary font-bold rounded-2xl hover:bg-brand-primary/5 active:scale-95 transition flex items-center justify-center gap-2 text-sm shadow-sm",children:[e.jsx(_,{className:"w-4.5 h-4.5"}),"Cetak Struk Pembayaran"]})]})]})}),e.jsx("div",{className:"absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 pb-6 px-5 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]",children:e.jsxs("div",{className:"max-w-xl mx-auto flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-slate-500 font-medium mb-0.5",children:"Ada yang kurang?"}),e.jsx("p",{className:"font-bold text-slate-800 text-sm",children:"Pesan menu tambahan"})]}),e.jsxs("button",{onClick:O,className:"bg-brand-primary text-white font-bold py-3.5 px-6 rounded-xl hover:bg-brand-primaryHover transition shadow-md active:scale-95 flex items-center gap-2",children:["Pesan Lagi",e.jsx(W,{className:"w-4 h-4"})]})]})})]})};export{F as default};

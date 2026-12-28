// Chấm điểm theo đáp án máy chủ gửi cho trang giáo viên (tệp này công khai nên KHÔNG ghi đáp án vào đây).
// Phần I: 0,25 mỗi câu. Phần II: 0,25 mỗi ý. Phần III: 0,5 mỗi câu; đề khác ghi thang riêng trong đáp án (d). Tab "Điểm …" trong bảng kết quả dùng cùng quy tắc.
// K.b: thang Phần II theo số ý đúng trong một câu, ví dụ [0; 0,1; 0,25; 0,5; 1]. K.tld: điểm tự luận cô tự chấm, không tính ở đây.
// Đọc số từ câu trả lời ngắn: "k = –3" → -3, "19.9 triệu/m2" → 19,9, "215.000.000 đồng" → 215000000.
function docSo(s){const t=String(s||'').normalize('NFC').toLowerCase().replace(/\s/g,'').replace(/[–−]/g,'-').replace(/^[a-z/]+=/,''),m=t.match(/^(-?\d[\d.,]*)(?:triệu.*|tr|đồng|đ|vnđ|vnd|k?m|m\/s|m\^?[23]|m[²³]|điểm|họcsinh|bạn|tuổi|giátrị|số|sốnguyêntố)?$/);if(!m)return NaN;return Number(/^\d{1,3}([.,]\d{3}){2,}$/.test(m[1])?m[1].replace(/[.,]/g,''):m[1].replace(/,/g,'.'));}
function dungSo(a,k){if(k.includes(';')){const n=s=>(String(s||'').match(/\d+/g)||[]).join();return n(a)===n(k);}// nhiều số nguyên trong một câu
const v=docSo(a),d=docSo(k);return v===d||(/triệu/.test(k)&&v===d*1e6)||(d>=1000&&/^\d{1,3}([.,\s]\d{3})+(?!\d)/.test(String(a||'').trim())&&docSo(String(a).replace(/[.,\s]/g,''))===d);}
function cham(w,K){const tf=K.tf.join(''),o={mc:w.mc.map((x,i)=>x===K.mc[i]),tf:w.tf.map((x,i)=>x===tf[i]),sa:w.sa.map((x,i)=>dungSo(x,K.sa[i]))},n=a=>a.filter(Boolean).length;const d=K.d||[.25,.25,.5];o.p=[n(o.mc)*d[0],K.b?K.tf.reduce((t,_,i)=>t+K.b[n(o.tf.slice(i*4,i*4+4))],0):n(o.tf)*d[1],n(o.sa)*d[2]].map(x=>Math.round(x*1000)/1000);o.max=[o.mc.length*d[0],K.b?K.tf.length*K.b[4]:o.tf.length*d[1],o.sa.length*d[2]];o.tong=Math.round((o.p[0]+o.p[1]+o.p[2])*1000)/1000;o.tren=o.max[0]+o.max[1]+o.max[2];return o;}
const diem=x=>String(x).replace('.',',');
if(typeof module!=='undefined')module.exports={docSo,dungSo,cham};

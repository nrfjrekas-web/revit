/* Alamat Web App Google Apps Script. Isi sekali di sini (URL berakhiran /exec) lalu deploy ulang.
   Bila terisi, perangkat baru langsung login dengan PIN dan mengambil data dari Sheet; pengguna tidak perlu mengetik URL atau token.
   Kosong = mode lokal (data hanya di perangkat). */
/* Tiap sekolah menyambungkan Apps Script sendiri lewat tombol "Sambungkan sekolah"; URL disimpan di perangkat. */
const GAS_URL=(()=>{try{return localStorage.getItem('sirevital_url')||''}catch(e){return ''}})();
function sambungSekolah(){
 const u=(prompt('Tempel URL Web App Apps Script sekolah Anda (berakhiran /exec):',GAS_URL)||'').trim();
 if(!u||u===GAS_URL)return;
 if(!/^https:\/\/script\.google\.com\/.+\/exec$/.test(u))return alert('URL tidak sesuai. Salin dari Deploy > Manage deployments.');
 if(!confirm('Data di perangkat ini akan dikosongkan lalu memakai sekolah tersebut. Pastikan data lama sudah dikirim ke Sheet. Lanjutkan?'))return;
 try{Object.keys(localStorage).filter(k=>k.startsWith('sirevital_v2')).forEach(k=>localStorage.removeItem(k));localStorage.setItem('sirevital_url',u)}catch(e){return alert('Penyimpanan browser tidak tersedia.')}
 location.reload();
}
/* ===== DATA (struktur 9 sheet PRD; disimpan di localStorage, bisa disinkronkan ke Google Sheet) ===== */
const K='sirevital_v2';
const SEED={
 CONFIG:{nama_sekolah:'',alamat:'',kode_desa:'',kop_atas:'',kota_ttd:'',total_rab:0,nama_kepsek:'',nip_kepsek:'',nama_sekretaris:'',nama_mandor:'',nama_komite:'',nama_bendahara:'',npsn:'',kab_kota:'',provinsi:'',nama_p2sp:'',nama_pengawas:'',no_pks:'',tgl_pks:'',tgl_dana:'',dana_70:0,nilai_admin:0,pin_sekretaris:'',pin_mandor:'',pin_kepsek:'',pin_bendahara:'',pin_operator:'',tahun_anggaran:'',tgl_mulai:'',rencana:'',gas_url:'',gas_token:'',gas_ver:0},
 DB_RAB:[],DB_MATERIAL:[],DB_PEKERJA:[],
 TRX_MASUK:[],TRX_KELUAR:[],TRX_PROGRES:[],TRX_ABSEN:[],TRX_KEUANGAN:[],LOG_AKTIVITAS:[]
};

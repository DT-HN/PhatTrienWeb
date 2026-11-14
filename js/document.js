const layTaiLieu = ma => KhoDuLieu.taiLieu.lay().find(tl => tl.ma === ma);

function hienThiKhoTaiLieu() {
  document.getElementById("luoiTaiLieu").innerHTML = KhoDuLieu.taiLieu.lay().filter(coTheXemMuc).map(tl => `
    <div class="the-noi-dung the-tai-lieu">
      <span class="huy-hieu huy-hieu-chu-de">${tl.dinhDang} &bull; #${tl.danhMuc}</span>
      <h3>${thoatHtml(tl.tieuDe)}</h3>
      <p>Tác giả: <strong>${thoatHtml(tl.tacGia)}</strong> &bull; Phạm vi: ${tl.phamVi}</p>
      <div class="nhom-hanh-dong">
        <button type="button" class="nut nut-nho nut-chinh" onclick="alert('Mở tài liệu: ' + layTaiLieu(${tl.ma}).tenTep)">Mở xem (${tl.luotTai})</button>
        <button type="button" class="nut nut-nho nut-vien" onclick="yeuCauDangNhap() && alert('Đã thích tài liệu!')">&#128077; Thích (${tl.luotThich})</button>
        <button type="button" class="nut nut-nho nut-vien" onclick="yeuCauDangNhap() && alert('Đã chia sẻ tài liệu!')">&#128257; Chia sẻ</button>
      </div>
    </div>`).join("");
}

document.addEventListener("DOMContentLoaded", hienThiKhoTaiLieu);
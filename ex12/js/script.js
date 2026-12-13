const TEN_THU = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

const namEl = document.getElementById("nam");
const thangEl = document.getElementById("thang");
const ngayEl = document.getElementById("ngay");
const thuEl = document.getElementById("thu");
const chaoEl = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay-nhap");
const oThang = document.getElementById("thang-nhap");
const oNam = document.getElementById("nam-nhap");

function soNgayCuaThang(thang, nam) {
    return new Date(nam, thang, 0).getDate();
}

function tenThu(ngay, thang, nam) {
    return TEN_THU[new Date(nam, thang - 1, ngay).getDay()];
}

function loiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio <= 17) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function veLich(ngay, thang, nam) {
    namEl.textContent = "Năm " + nam;
    thangEl.textContent = "Tháng " + thang;
    ngayEl.textContent = ngay;
    thuEl.textContent = tenThu(ngay, thang, nam);
    chaoEl.textContent = loiChao();
}

function xuLyIn(event) {
    event.preventDefault();

    const ngay = parseInt(oNgay.value, 10);
    const thang = parseInt(oThang.value, 10);
    const nam = parseInt(oNam.value, 10);

    if (!ngay || !thang || !nam || thang < 1 || thang > 12 || nam < 1) {
        alert("Vui lòng nhập Ngày / Tháng / Năm hợp lệ.");
        return;
    }
    if (ngay < 1 || ngay > soNgayCuaThang(thang, nam)) {
        alert("Tháng " + thang + " năm " + nam + " chỉ có tối đa " + soNgayCuaThang(thang, nam) + " ngày.");
        return;
    }

    veLich(ngay, thang, nam);
}

function khoiTao() {
    const homNay = new Date();
    oNgay.value = homNay.getDate();
    oThang.value = homNay.getMonth() + 1;
    oNam.value = homNay.getFullYear();
    veLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
    form.addEventListener("submit", xuLyIn);
}

khoiTao();

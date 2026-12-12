const bagianForm = document.getElementById('bagianForm');
const formBooking = document.getElementById('formBooking');
const bagianInvoice = document.getElementById('bagianInvoice');
const pesanError = document.getElementById('pesanError');
const tombolKembali = document.getElementById('tombolKembali');

const inputNama = document.getElementById('nama');
const inputPaket = document.getElementById('paket');
const inputJumlah = document.getElementById('jumlah');
const inputBerangkat = document.getElementById('berangkat');

const dataPaket = {
    "Bali Escape": {
        durasi: "3 Hari 2 Malam",
        malam: 2,
        harga: 2450000
    },

    "Bromo Sunrise Trip": {
        durasi: "2 Hari 1 Malam",
        malam: 1,
        harga: 1350000
    },

    "Raja Ampat Discovery": {
        durasi: "4 Hari 3 Malam",
        malam: 3,
        harga: 5750000
    },
    
    "Labuan Bajo Explorer": {
        durasi: "3 Hari 2 Malam",
        malam: 2,
        harga: 3950000
    }
}

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString('id-ID');
}

function formatTanggal(tanggal) {
    return tanggal.toLocaleString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

formBooking.addEventListener('submit', function(event) {
    event.preventDefault();

    const nama = inputNama.value;
    const paket = inputPaket.value;
    const jumlah = Number(inputJumlah.value);
    const berangkat = inputBerangkat.value;

    const dataError = [];

    const tglBerangkat = new Date(berangkat);

    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);

    if (nama === "") {
        dataError.push("Nama harus diisi");
    } else if (nama.length < 3) {
        dataError.push("Nama minimal 3 karakter");
    }

    if (paket === "") {
        dataError.push("Paket harus dipilih");
    }
    
    if (inputJumlah.value === "") {
        dataError.push("Jumlah harus diisi");
    } else if (jumlah < 1) {
        dataError.push("Jumlah minimal 1");
    } else if (jumlah > 20) {
        dataError.push("Jumlah maksimal 20");
    }

    if (berangkat === "") {
        dataError.push("Tanggal berangkat harus diisi");
    } else if (tglBerangkat < hariIni) {
        dataError.push("Tanggal berangkat tidak boleh sebelum hari ini");
    }

    if (dataError.length > 0) {
        pesanError.innerHTML = dataError.join("<br>");
        pesanError.classList.remove("d-none");
        return;
    }

    const detail = dataPaket[paket];
    const total = detail.harga * jumlah;

    document.getElementById("outNama").textContent = nama;
    document.getElementById("outPaket").textContent = paket;
    document.getElementById("outBerangkat").textContent = formatTanggal(tglBerangkat);
    document.getElementById("outDurasi").textContent = detail.durasi;
    document.getElementById("outPeserta").textContent = jumlah + " orang";
    document.getElementById("outHarga").textContent = formatRupiah(detail.harga);
    document.getElementById("outTotal").textContent = formatRupiah(total);

    bagianForm.classList.add("d-none");
    bagianInvoice.classList.remove("d-none");
});

tombolKembali.addEventListener('click', function() {
    formBooking.reset();
    pesanError.innerHTML = "";
    pesanError.classList.add("d-none");
    bagianInvoice.classList.add("d-none");
    bagianForm.classList.remove("d-none");
});
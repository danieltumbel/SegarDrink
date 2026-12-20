
/* =========================================
   1. FILTER KATEGORI
========================================= */

// Ambil seluruh elemen kategori
const categoryCards = document.querySelectorAll(
    ".category-card"
);

// Ambil seluruh kartu produk
const productCards = document.querySelectorAll(
    ".product-card"
);

// Elemen jumlah produk
const productCount = document.getElementById(
    "productCount"
);

// Elemen ketika produk kosong
const emptyMenu = document.getElementById(
    "emptyMenu"
);


// Fungsi filter kategori
function filterMenu(kategori) {

    let jumlahProduk = 0;

    // Periksa setiap produk
    productCards.forEach((produk) => {

        const kategoriProduk = produk.dataset.category;

        if (
            kategori === "semua" ||
            kategoriProduk === kategori
        ) {

            produk.style.display = "block";
            jumlahProduk++;

        } else {

            produk.style.display = "none";

        }

    });


    // Perbarui jumlah produk
    productCount.textContent = jumlahProduk;


    // Tampilkan pesan jika produk kosong
    emptyMenu.hidden = jumlahProduk !== 0;


    // Ubah kategori aktif
    categoryCards.forEach((card) => {

        const aktif =
            card.dataset.category === kategori;

        card.classList.toggle("active", aktif);

        card.setAttribute(
            "aria-pressed",
            aktif ? "true" : "false"
        );

    });

}


// Event klik kategori
categoryCards.forEach((card) => {

    card.addEventListener("click", () => {

        const kategori = card.dataset.category;

        filterMenu(kategori);

    });

});


// Tampilkan semua produk saat halaman pertama dibuka
filterMenu("semua");



/* =========================================
   2. LOCAL STORAGE KERANJANG
========================================= */

// Mengambil data keranjang
function getKeranjang() {

    try {

        const data = localStorage.getItem("keranjang");

        const keranjang = data ? JSON.parse(data) : [];

        return Array.isArray(keranjang) ? keranjang : [];

    } catch (error) {

        console.error("Data keranjang tidak valid:", error);

        return [];

    }

}


// Menyimpan data keranjang
function simpanKeranjang(keranjang) {

    localStorage.setItem(
        "keranjang",
        JSON.stringify(keranjang)
    );

}



// =========================================
// 3. NOTIFIKASI
// =========================================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById(
    "toastMessage"
);

let toastTimer;


function tampilkanNotifikasi(pesan) {

    toastMessage.textContent = pesan;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}



// =========================================
// 4. TAMBAH PRODUK KE KERANJANG
// =========================================

const tombolTambah = document.querySelectorAll(
    ".btn-add"
);


tombolTambah.forEach((tombol) => {

    tombol.addEventListener("click", () => {

        const nama = tombol.dataset.name;

        const harga = Number(tombol.dataset.price);

        let keranjang = getKeranjang();


        // Periksa apakah produk sudah ada
        const produkAda = keranjang.find(
            (item) => item.nama === nama
        );


        if (produkAda) {

            // Tambahkan jumlah produk
            produkAda.jumlah++;

        } else {

            // Tambahkan produk baru
            keranjang.push({

                nama: nama,

                harga: harga,

                jumlah: 1

            });

        }


        // Simpan ke localStorage
        simpanKeranjang(keranjang);


        // Tampilkan notifikasi
        tampilkanNotifikasi(
            nama + " berhasil ditambahkan ke keranjang!"
        );

    });

});

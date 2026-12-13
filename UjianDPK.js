
let jumlahPembeli = Number(prompt("Masukkan jumlah pembeli:"));
let hargaBuku = 5000;

function hitungDiskon(jumlahBuku) {
    let potongan = 0;
    let diskon1 = 0;
    let diskon2 = 0;
    let diskon3 = 0;

    if (jumlahBuku <= 100) {
        potongan = 0;

    } else if (jumlahBuku <= 200) {
        diskon1 = 5;
        diskon2 = 15;

        potongan = (100 * hargaBuku * 5 / 100) +
                   ((jumlahBuku - 100) * hargaBuku * 15 / 100);

    } else {
        diskon1 = 7;
        diskon2 = 17;
        diskon3 = 27;

        potongan = (100 * hargaBuku * 7 / 100) +
                   (100 * hargaBuku * 17 / 100) +
                   ((jumlahBuku - 200) * hargaBuku * 27 / 100);
    }

    let hargaAwal = jumlahBuku * hargaBuku;
    let hargaAkhir = hargaAwal - potongan;

    return [diskon1, diskon2, diskon3, hargaAkhir];
}

for (let i = 1; i <= jumlahPembeli; i++) {
    let jumlahBuku = Number(prompt(`Masukkan jumlah buku pembeli ke-${i}:`));

    let hasil = hitungDiskon(jumlahBuku);

    alert(
        `PEMBELI KE-${i}
Jumlah Buku: ${jumlahBuku}

Diskon 100 buku pertama: ${hasil[0]}%
Diskon 100 buku kedua: ${hasil[1]}%
Diskon buku sisanya: ${hasil[2]}%

Harga Akhir: Rp${hasil[3]}`
    );
}

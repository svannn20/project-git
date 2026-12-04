// Insert document customers
db.customers.insertOne({
    _id: "khannedy",
    name: "Eko Kurniawan Khannedy"
});

db.customers.insertOne({
    _id: "lerr",
    name: "Farrel Syafiq Aidawan"
});

// Insert document products
db.products.insertMany([
    {
        _id: 1,
        name: "Indomie Ayam Bawang",
        price: new NumberLong(2000)
    },
    {
        _id: 2,
        name: "Mie Sedap",
        price: new NumberLong(2000)
    }
]);

db.products.insertMany([
    {
        _id: 1,
        name: "BMW M4",
        price: new NumberLong(2000)
    },
    {
        _id: 2,
        name: "MOTO BMW S 1000 RR",
        price: new NumberLong(2000)
    }
]);

// Insert document orders
db.orders.insertOne({
    _id: new ObjectId(),
    total: new NumberLong(8000),
    items: [
        {
            product_id: 1,
            price: new NumberLong(2000),
            quantity: new NumberInt(2)
        },
        {
            product_id: 2,
            price: new NumberLong(2000),
            quantity: new NumberInt(2)
        }
    ]
})

// Studi kasus

db.nama_pelanggan.insertMany([
    {
        _id: 1,
        nama: "Farrel Syafiq",
        tgl_lahir: "2009-02-08",
        status: "active"
    },

    {
        _id: 2,
        nama: "Iqbal Abdullah",
        tgl_lahir: "1999-01-07",
        status: "active"
    },

    {
        _id: 3,
        nama: "Dani Hayatullah",
        tgl_lahir: "2004-04-07",
        status: "active"
    },

    {
        _id: 4,
        nama: "Hasan Firmawan",
        tgl_lahir: "2010-04-09",
        status: "active"
    },

    {
        _id: 5,
        nama: "Abyan Ali",
        tgl_lahir: "2008-05-03",
        status: "active"
    },
    
])

db.nama_buku.insertMany([
  {
    _id: 1,
    judul: "Laskar Pelangi",
    penulis: "Andrea Hirata",
    tahun_terbit: 2005,
    stok: 10
  },
  {
    _id: 2,
    judul: "Bumi",
    penulis: "Tere Liye",
    tahun_terbit: 2014,
    stok: 15
  },
  {
    _id: 3,
    judul: "Filosofi Teras",
    penulis: "Henry Manampiring",
    tahun_terbit: 2018,
    stok: 8
  },
  {
    _id: 4,
    judul: "Negeri 5 Menara",
    penulis: "Ahmad Fuadi",
    tahun_terbit: 2009,
    stok: 12
  },
  {
    _id: 5,
    judul: "Laut Bercerita",
    penulis: "Leila S. Chudori",
    tahun_terbit: 2017,
    stok: 5
  }
])

db.Peminjaman.insertMany([
  {
    _id: 1,
    pelanggan_id: 1,
    tanggal_pinjam: "2026-11-20",
    tanggal_kembali: "2026-11-27",
    status: "selesai",
    daftar_buku: [
      {
        buku_id: 1,
        judul: "Laskar Pelangi",
        jumlah: 1
      }
    ]
  },
  {
    _id: 2,
    pelanggan_id: 1,
    tanggal_pinjam: "2026-11-25",
    tanggal_kembali: "2026-12-02",
    status: "dipinjam",
    daftar_buku: [
      {
        buku_id: 2,
        judul: "Bumi",
        jumlah: 1
      },
      {
        buku_id: 3,
        judul: "Filosofi Teras",
        jumlah: 1
      }
    ]
  },
  {
    _id: 3,
    pelanggan_id: 1,
    tanggal_pinjam: "2026-11-26",
    tanggal_kembali: "2026-12-03",
    status: "dipinjam",
    daftar_buku: [
      {
        buku_id: 4,
        judul: "Negeri 5 Menara",
        jumlah: 1
      }
    ]
  },
  {
    _id: 4,
    pelanggan_id: 1,
    tanggal_pinjam: "2026-11-28",
    tanggal_kembali: "2026-12-05",
    status: "dipinjam",
    daftar_buku: [
      {
        buku_id: 5,
        judul: "Laut Bercerita",
        jumlah: 1
      },
      {
        buku_id: 1,
        judul: "Laskar Pelangi",
        jumlah: 1
      }
    ]
  },
  {
    _id: 5,
    pelanggan_id: 1,
    tanggal_pinjam: "2026-11-29",
    tanggal_kembali: "2026-12-06",
    status: "dipinjam",
    daftar_buku: [
      {
        buku_id: 3,
        judul: "Filosofi Teras",
        jumlah: 1
      }
    ]
  }
])


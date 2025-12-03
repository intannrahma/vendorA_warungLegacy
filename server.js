require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')

app.use(cors())
app.use(express.json())

const products = [
  {
    kd_produk: "A001",
    nm_brg: "Kopi Bubuk 100g",
    hrg: "15000",
    ket_stok: "ada"
  },
  {
    kd_produk: "A002",
    nm_brg: "Teh Hijau 50gr",
    hrg: "12000",
    ket_stok: "habis"
  },
  {
    kd_produk: "A003",
    nm_brg: "Gula Aren 250gr",
    hrg: "18000",
    ket_stok: "ada"
  },
  {
    kd_produk: "A004",
    nm_brg: "Susu Kambing 500ml",
    hrg: "25000",
    ket_stok: "ada"
  },
  {
    kd_produk: "A005",
    nm_brg: "Minyak Kelapa 1L",
    hrg: "35000",
    ket_stok: "habis"
  }
]

app.get('/api/products', (req, res) => {
  res.json(products)
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`)
})
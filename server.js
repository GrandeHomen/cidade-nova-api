require('dotenv').config()

const express = require('express')
const cors = require('cors')
const mercadopago = require('mercadopago')

const paymentRoute = require('./routes/payment')

const app = express()

app.use(cors())
app.use(express.json())

mercadopago.configure({
  access_token: process.env.MERCADO_PAGO_ACCESS_TOKEN
})

app.use('/', paymentRoute)

app.listen(process.env.PORT, () => {
  console.log('Servidor rodando')
})
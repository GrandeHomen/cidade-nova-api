const express = require('express')
const router = express.Router()

const mercadopago = require('mercadopago')
const axios = require('axios')

router.post('/create-payment', async (req, res) => {

  try {

    const { items, total, discord } = req.body

    const payment = await mercadopago.payment.create({
      transaction_amount: Number(total),

      description: 'Compra Cidade Nova Store',

      payment_method_id: 'pix',

      payer: {
        email: 'comprador@email.com'
      }
    })

    await axios.post(process.env.DISCORD_WEBHOOK, {

      embeds: [
        {
          title: '🛒 Nova Compra',
          color: 16753920,

          fields: [
            {
              name: 'Discord',
              value: discord
            },

            {
              name: 'Itens',
              value: items.map(i => i.name).join(', ')
            },

            {
              name: 'Total',
              value: `R$ ${total}`
            }
          ]
        }
      ]
    })

    res.json({

      qr_code:
        payment.body.point_of_interaction.transaction_data.qr_code_base64,

      pix_code:
        payment.body.point_of_interaction.transaction_data.qr_code
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      error: 'Erro ao gerar pagamento'
    })
  }
})

module.exports = router
import express from 'express'
import fruitsRoutes from '../services/fruit.service.js'

const route = express.Router()

route.get("/", (req,rest) =>{
    const dado = fruitservice.getAll()
    rest.json(dado)


})


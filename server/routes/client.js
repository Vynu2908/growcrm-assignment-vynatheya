import express from 'express'
import { verifyToken } from '../middleware/auth.js'
import { addClient, updateClient, getClients } from '../controllers/client.js'

const router = express.Router()

// Add authentication middleware if needed
// router.use(verifyToken);

// POST - Add new client
router.post("/add", addClient);

// PUT - Update client
router.put("/edit/:id", updateClient);

// GET - Get all clients
router.get("/", getClients);

export default router
// Require Express and Express router
const express = require('express')
const router = express.Router()

const userController = require('../../controllers/userController')
const { authenticator } = require('../../middleware/auth')

// Define routes
// Export router
module.exports = router

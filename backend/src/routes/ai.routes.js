const express = require('express');
const router = express.Router();
const { getResponse } = require('../controller/ai.controller');

router.post("/get-response",getResponse);



module.exports = router;
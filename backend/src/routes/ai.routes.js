const express = require('express');
const router = express.Router();
const { getResponse } = require('../controller/ai.controller');

router.get("/get-response",getResponse);



module.exports = router;
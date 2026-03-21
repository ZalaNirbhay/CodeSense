const express= require('express');
const router= express.Router();
const generateContent = require('../services/ai.service');

const getResponse= async (req,res)=>{
    const { prompt, code } = req.body || {};
    const inputText = typeof prompt === 'string' ? prompt : code;

    if (typeof inputText !== 'string' || !inputText.trim()) {
        return res.status(400).json({ error: 'Request body must contain a non-empty "prompt" or "code" string' });
    }

    try {
        const response = await generateContent(inputText);
        return res.send(response);
    } catch (error) {
        return res.status(500).json({
            error: 'Failed to generate AI response',
            details: error.message,
        });
    }
}

module.exports= {getResponse};
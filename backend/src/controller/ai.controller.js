const express= require('express');
const router= express.Router();
const generateContent = require('../services/ai.service');

const getResponse= async (req,res)=>{
    const { prompt } = req.body || {};

    if (typeof prompt !== 'string' || !prompt.trim()) {
        return res.status(400).json({ error: 'Prompt must be a non-empty string' });
    }

    try {
        const response = await generateContent(prompt);
        return res.send(response);
    } catch (error) {
        return res.status(500).json({
            error: 'Failed to generate AI response',
            details: error.message,
        });
    }
}

module.exports= {getResponse};
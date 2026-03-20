const {GoogleGenerativeAI} = require('@google/generative-ai');
require('dotenv').config();

const genAi=new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAi.getGenerativeModel({model:"gemini-3-flash-preview"});

async function generateConent(prompt){
    const result = await model.generateContent(prompt);

    return result.response.text();
}

module.exports = generateConent;
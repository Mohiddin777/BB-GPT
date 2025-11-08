// Firebase Cloud Function to proxy Chat requests to OpenAI.
// Deploy with `firebase deploy --only functions`
const functions = require('firebase-functions');
const fetch = require('node-fetch');
exports.chat = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin','*');
  res.set('Access-Control-Allow-Methods','GET,POST,OPTIONS');
  res.set('Access-Control-Allow-Headers','Content-Type');
  if(req.method === 'OPTIONS') return res.status(204).send('');
  const body = req.body || {};
  const apiKey = functions.config().openai && functions.config().openai.key ? functions.config().openai.key : process.env.OPENAI_API_KEY;
  if(!apiKey) return res.json({ text: 'No OpenAI key configured. Set functions config with `firebase functions:config:set openai.key="YOUR_KEY"`' });
  try{
    const prompt = body.type === 'image' ? 'User sent an image. Describe or help with it.' : (body.text || '');
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+apiKey },
      body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], max_tokens: 800 })
    });
    const oj = await resp.json();
    const out = oj?.choices?.[0]?.message?.content || JSON.stringify(oj);
    res.json({ text: out });
  }catch(err){
    res.status(500).json({ text: 'Function error: '+err.message });
  }
});

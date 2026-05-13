// FoodWise AI Configuration
const AI_CONFIG = {
    API_KEY: 'Your API key here',
   API_URL: "https://api.groq.com/openai/v1/chat/completions"
};

// Easy API Key Update Function
function updateApiKey(newKey) {
    AI_CONFIG.API_KEY = newKey;
    console.log('✅ API Key Updated Successfully');
}
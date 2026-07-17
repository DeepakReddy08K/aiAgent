import axios from 'axios';

export const callAI = async (messages) => {
  try {
    const response = await axios.post(
      process.env.LLM_BASE_URL,
      {
        model: process.env.LLM_MODEL,
        messages,
        temperature: 0.3,
        max_tokens: 1024,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.LLM_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (err) {
    console.error('LLM API error:', err.response?.data || err.message);
    throw new Error('AI service failed to respond.');
  }
};
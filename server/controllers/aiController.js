const OpenAI = require('openai');

// @desc    Generate a project idea using OpenAI
// @route   POST /api/ai/generate-idea
const generateIdea = async (req, res) => {
  const { prompt } = req.body;

  // Fallback mock when no API key is set
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key') {
    const mockIdeas = [
      {
        title: 'AI-Powered Resume Screener',
        description:
          'A machine learning tool that parses resumes and ranks candidates based on job description fit using NLP and semantic similarity scoring.',
        category: 'AI/ML',
        estimatedCost: '$3,000 – $6,000',
        timeline: '6–10 weeks',
      },
      {
        title: 'Smart Inventory Management System',
        description:
          'A web app using AI to predict stock shortages, automate reorder alerts, and generate visual analytics dashboards for warehouse managers.',
        category: 'Web Development',
        estimatedCost: '$4,000 – $8,000',
        timeline: '8–12 weeks',
      },
      {
        title: 'Personalized Learning Platform',
        description:
          'An adaptive e-learning platform that adjusts study material difficulty based on student performance, powered by reinforcement learning.',
        category: 'AI/ML',
        estimatedCost: '$6,000 – $12,000',
        timeline: '12–16 weeks',
      },
    ];
    const idea = mockIdeas[Math.floor(Math.random() * mockIdeas.length)];
    return res.json({ idea });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const userPrompt = prompt
      ? `Generate a software or AI project idea related to: ${prompt}`
      : 'Generate a unique and innovative software or AI project idea for a business.';

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are a senior software architect. Generate creative, actionable project ideas in JSON format with fields: title, description, category, estimatedCost, timeline.',
        },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 500,
      temperature: 0.8,
    });

    const content = completion.choices[0].message.content;

    // Try to parse JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const idea = jsonMatch ? JSON.parse(jsonMatch[0]) : { description: content };

    res.json({ idea });
  } catch (error) {
    res.status(500).json({ message: 'AI generation failed', error: error.message });
  }
};

module.exports = { generateIdea };

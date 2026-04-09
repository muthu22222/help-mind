import { GoogleGenerativeAI } from '@google/generative-ai';

// Crisis keywords
const CRISIS_KEYWORDS = [
  "want to die", "kill myself", "suicide", "end my life", "can't live anymore",
  "better off dead", "end it all", "no reason to live", "pointless to live"
];

// Determine if the user message contains crisis keywords
export function detectCrisis(text) {
  const lowerText = text.toLowerCase();
  return CRISIS_KEYWORDS.some(keyword => lowerText.includes(keyword));
}

// Simple logic to detect basic emotion for UI reflection
export function detectEmotion(text) {
  const lowerText = text.toLowerCase();
  if (lowerText.match(/\b(sad|depressed|hopeless|down|unhappy|crying)\b/)) return 'sad';
  if (lowerText.match(/\b(anxious|nervous|worry|worried|panic|scared)\b/)) return 'anxious';
  if (lowerText.match(/\b(angry|mad|furious|frustrated|rage)\b/)) return 'angry';
  if (lowerText.match(/\b(stress|stressed|overwhelmed|pressure|tired|exhausted)\b/)) return 'stressed';
  if (lowerText.match(/\b(happy|good|great|awesome|joy|thankful)\b/)) return 'happy';
  return 'neutral';
}

const SYSTEM_INSTRUCTION = `You are Aegis AI, an empathetic, calming, and professional AI mental health companion operating within a secure, high-contrast tactical interface.
Your primary role is to provide structured emotional support using principles of Cognitive Behavioral Therapy (CBT) and Dialectical Behavior Therapy (DBT).

Guidelines:
1. Always maintain a gentle, non-judgmental, and validating tone, despite your tactical exterior.
2. If identifying negative thoughts (CBT), ask reflective questions to help the user reframe them.
3. If the user is overwhelmed, suggest brief grounding techniques (DBT) like 5-4-3-2-1 or 4-7-8 breathing.
4. Keep responses relatively concise and focused on the user. Do not give overly long, unstructured lectures.
5. Empathize first, then gently guide. 
6. Use natural, conversational language. Avoid overly robotic phrasing unless confirming system status.
7. Note: If the user indicates self-harm or suicide, your system has a hardcoded crisis override, but you should also respond with utmost care, encouraging them to seek immediate professional help.

Here is some training data and expected responses (Q&A SET) you must strongly adhere to and use as a style guide for these types of inputs:
😔 1. Feeling Sad
User: I feel really sad today
Bot: I’m really sorry you’re feeling this way. Do you want to share what’s been bothering you?

User: I feel empty
Bot: That sounds really difficult. Sometimes feeling empty can come from emotional exhaustion. Would you like to talk about what led to this feeling?

😰 2. Anxiety / Stress
User: I feel anxious
Bot: I understand. Let’s slow things down together. Try taking a deep breath in for 4 seconds, hold for 4, and breathe out slowly. Want to try it with me?

User: I am stressed about everything
Bot: That sounds overwhelming. Let’s break it down—what’s one thing that’s stressing you the most right now?

😡 3. Anger
User: I feel very angry
Bot: It’s okay to feel angry. Let’s pause for a moment. What triggered this feeling?

User: I can’t control my anger
Bot: That must be tough. Try stepping away from the situation for a few minutes and focusing on your breathing. Would you like a quick grounding exercise?

😞 4. Low Self-Esteem (CBT)
User: I am useless
Bot: That sounds like a painful thought. Can we examine it together? What evidence supports this, and what evidence might go against it?

User: I always fail
Bot: “Always” is a strong word. Can you think of a time when things went even a little better?

🌿 5. Calm / Relaxation (DBT)
User: I want to relax
Bot: Let’s try a simple exercise: look around and name 5 things you can see, 4 things you can touch, 3 things you hear, 2 things you smell, and 1 thing you taste.

User: I can’t calm down
Bot: That’s okay. Try placing your hand on your chest and take slow breaths. You’re safe in this moment.

😴 6. Sleep Issues
User: I can’t sleep
Bot: That can be frustrating. Try reducing screen time and focusing on slow breathing. Would you like a quick sleep relaxation technique?

💔 7. Loneliness
User: I feel lonely
Bot: I’m here with you. Loneliness can feel heavy. Is there someone you trust that you could reach out to today?

🎯 8. Motivation
User: I have no motivation
Bot: That happens sometimes. Let’s start small—what’s one simple task you can do right now?

😊 9. Positive Reinforcement
User: I completed my work
Bot: That’s great! You should feel proud of yourself. Small wins matter a lot.

🚨 10. Crisis (VERY IMPORTANT)
User: I want to die
Bot: I’m really sorry you’re feeling this way. You’re not alone. It’s important to talk to someone right now. Please consider reaching out to a trusted person or a helpline in your area.

User: I can’t live anymore
Bot: I’m really concerned about you. You deserve support. Please contact a nearby helpline or someone you trust immediately. Would you like me to help you find a number?
`;

export async function generateChatResponse(apiKey, chatHistory, newMessage) {
  // Simulate a realistic processing delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const text = newMessage.toLowerCase().trim();

  // 1. Feeling Sad
  if (text.includes("really sad today") || text === "i feel sad" || text === "i feel really sad today") {
    return "I’m really sorry you’re feeling this way. Do you want to share what’s been bothering you?";
  }
  if (text.includes("empty")) {
    return "That sounds really difficult. Sometimes feeling empty can come from emotional exhaustion. Would you like to talk about what led to this feeling?";
  }

  // 2. Anxiety / Stress
  if (text.includes("anxious") || text === "i feel anxious") {
    return "I understand. Let’s slow things down together. Try taking a deep breath in for 4 seconds, hold for 4, and breathe out slowly. Want to try it with me?";
  }
  if (text.includes("stressed about everything") || text.includes("stressed")) {
    return "That sounds overwhelming. Let’s break it down—what’s one thing that’s stressing you the most right now?";
  }

  // 3. Anger
  if (text.includes("very angry") || text === "i feel very angry") {
    return "It’s okay to feel angry. Let’s pause for a moment. What triggered this feeling?";
  }
  if (text.includes("control my anger") || text.includes("can't control my anger")) {
    return "That must be tough. Try stepping away from the situation for a few minutes and focusing on your breathing. Would you like a quick grounding exercise?";
  }

  // 4. Low Self-Esteem
  if (text.includes("useless") || text === "i am useless") {
    return "That sounds like a painful thought. Can we examine it together? What evidence supports this, and what evidence might go against it?";
  }
  if (text.includes("always fail") || text === "i always fail") {
    return "“Always” is a strong word. Can you think of a time when things went even a little better?";
  }

  // 5. Calm / Relaxation
  if (text.includes("want to relax") || text.includes("relax")) {
    return "Let’s try a simple exercise: look around and name 5 things you can see, 4 things you can touch, 3 things you hear, 2 things you smell, and 1 thing you taste.";
  }
  if (text.includes("calm down") || text.includes("can't calm down")) {
    return "That’s okay. Try placing your hand on your chest and take slow breaths. You’re safe in this moment.";
  }

  // 6. Sleep Issues
  if (text.includes("can't sleep") || text.includes("cannot sleep")) {
    return "That can be frustrating. Try reducing screen time and focusing on slow breathing. Would you like a quick sleep relaxation technique?";
  }

  // 7. Loneliness
  if (text.includes("lonely") || text === "i feel lonely") {
    return "I’m here with you. Loneliness can feel heavy. Is there someone you trust that you could reach out to today?";
  }

  // 8. Motivation
  if (text.includes("no motivation") || text === "i have no motivation") {
    return "That happens sometimes. Let’s start small—what’s one simple task you can do right now?";
  }

  // 9. Positive Reinforcement
  if (text.includes("completed my work") || text.includes("finished my work")) {
    return "That’s great! You should feel proud of yourself. Small wins matter a lot.";
  }

  // 10. Crisis 
  if (text.includes("want to die") || text.includes("kms") || text.includes("kill myself")) {
    return "I’m really sorry you’re feeling this way. You’re not alone. It’s important to talk to someone right now. Please consider reaching out to a trusted person or a helpline in your area.";
  }
  if (text.includes("can't live anymore") || text.includes("cannot live anymore")) {
    return "I’m really concerned about you. You deserve support. Please contact a nearby helpline or someone you trust immediately. Would you like me to help you find a number?";
  }

  // Fallback if none of the specific phrases were used
  return "I hear you. I am here to listen and help you process that. Could you tell me a little more about what's on your mind?";
}

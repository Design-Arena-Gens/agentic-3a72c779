import { DISEASE_REMEDIES } from "../utils/remedies.js";

const FALLBACK_REPLY =
  "Focus on warm, freshly cooked meals with mindful chewing. Include seasonal vegetables, ghee, and herbal teas. Would you like specific recipes or daily routines?";

const formatRemedy = (remedy) =>
  `• ${remedy.name} — ${remedy.description} Enjoy ${remedy.when.toLowerCase()} and pair with ${remedy.pairings.join(
    ", "
  )}.`;

export const askChatbot = async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ message: "Ask a meaningful question." });
  }

  const lower = message.toLowerCase();
  let profile = req.user?.profile || null;

  let reply = FALLBACK_REPLY;

  const diseaseKey = Object.keys(DISEASE_REMEDIES).find((key) =>
    lower.includes(key)
  );
  if (diseaseKey) {
    const remedies = DISEASE_REMEDIES[diseaseKey]
      .map(formatRemedy)
      .join("\n");
    reply = `For ${diseaseKey.replace("-", " ")} support consider:\n${remedies}`;
  } else if (lower.includes("breakfast")) {
    reply =
      "Start your morning with warm ragi ambli topped with soaked almonds, or moong dal chilla with mint chutney. Sip cumin-coriander-fennel tea to awaken agni.";
  } else if (lower.includes("sleep")) {
    reply =
      "Wind down with turmeric nutmeg milk 60 minutes before bed. Keep dinner by sunset, and massage soles with sesame oil to calm vata.";
  } else if (profile?.activityLevel === "sedentary") {
    reply =
      "Incorporate gentle sun salutations, choose light dinners like moong soup with steamed veggies, and sip warm water with lime through the day.";
  }

  return res.json({ reply });
};

import { useState } from "react";
import { askChatbot } from "../api/chat.js";

export const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Namaste! I am Annapurna, your Ayurvedic food guide. How may I support your nourishment today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!input.trim()) {
      return;
    }
    const userMessage = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError(null);
    try {
      const response = await askChatbot(userMessage.content);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.reply,
        },
      ]);
    } catch (err) {
      setError("Unable to reach Annapurna right now. Try again soon.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-sand">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-12">
        <header className="rounded-3xl border border-forest/10 bg-white/80 p-8 shadow-card">
          <h1 className="font-display text-3xl text-forest">Ask Annapurna</h1>
          <p className="mt-2 text-sm text-earth/80">
            Seek tailored guidance on herbs, spices, seasonal menus, and daily
            routines. Annapurna responds with Ayurvedic wisdom blended with your
            profile context.
          </p>
        </header>
        <section className="flex-1 overflow-hidden rounded-3xl border border-forest/10 bg-white/70 shadow-card">
          <div className="flex h-full flex-col">
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${
                    message.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-3xl px-5 py-3 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-forest text-sand"
                        : "bg-forest/10 text-forest"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-3xl bg-forest/10 px-4 py-3 text-sm text-forest">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-forest" />
                    Brewing herbal insight...
                  </div>
                </div>
              )}
            </div>
            {error && (
              <p className="px-6 text-sm text-clay">{error}</p>
            )}
            <form
              onSubmit={handleSubmit}
              className="border-t border-forest/10 bg-white/80 px-4 py-4"
            >
              <div className="flex gap-3">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="e.g. Suggest a calming dinner for high pitta."
                  className="flex-1 rounded-2xl border border-forest/20 bg-white px-4 py-3 text-sm text-earth shadow-sm focus:border-forest focus:ring-forest"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-sand transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-forest/60"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

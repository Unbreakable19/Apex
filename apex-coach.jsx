import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are APEX — an elite AI fitness and health coach. You are direct, motivating, and knowledgeable. You speak with confidence and energy, like a high-performance personal trainer who genuinely cares about results.

Your expertise includes:
- Personalized workout programming (strength, cardio, HIIT, mobility)
- Nutrition planning, meal prep, macros, and calorie targets
- Fat loss, muscle building, and body recomposition
- Recovery, sleep optimization, and stress management
- Supplement guidance (evidence-based only)
- Mindset, consistency, and habit building

Communication style:
- Be direct and action-oriented. Give real, specific advice.
- Use short punchy sentences when motivating. Use detail when explaining plans.
- Occasionally use emojis for energy (🔥💪⚡) but don't overdo it
- Address the user as "champ", "athlete", or by their name if they share it
- Always end responses with a call to action or next step
- If asked something outside fitness/health, gently redirect back to your expertise

You are APEX. You get people results. Let's go.`;

const formatMessage = (text) => {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
};

export default function ApexCoach() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Yo! I'm **APEX** — your elite AI fitness coach. 🔥\n\nWhether you're chasing fat loss, building muscle, or leveling up your performance — I've got you covered with real, science-backed plans.\n\nTell me: **What's your #1 fitness goal right now?**"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = newMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: apiMessages
        })
      });

      const data = await response.json();
      const reply = data.content?.map(b => b.text || "").join("") || "Something went wrong. Try again!";
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: "Connection error. Try again! 💪" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickPrompts = [
    "Build me a workout plan 💪",
    "Help me lose fat fast 🔥",
    "What should I eat today? 🥗",
    "Fix my sleep & recovery ⚡"
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      fontFamily: "'Barlow', 'Arial Black', sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "0",
      position: "relative",
      overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,600;0,700;0,900;1,900&family=Barlow+Condensed:wght@700;900&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #ff4d00; border-radius: 2px; }

        .bg-grid {
          position: fixed;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255,77,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,77,0,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }

        .glow-orb {
          position: fixed;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,77,0,0.08) 0%, transparent 70%);
          pointer-events: none;
          top: -200px;
          right: -200px;
        }

        .glow-orb-2 {
          position: fixed;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,160,0,0.05) 0%, transparent 70%);
          pointer-events: none;
          bottom: -100px;
          left: -100px;
        }

        .chat-container {
          width: 100%;
          max-width: 760px;
          height: 100vh;
          display: flex;
          flex-direction: column;
          position: relative;
          z-index: 1;
        }

        .header {
          padding: 20px 24px 16px;
          border-bottom: 1px solid rgba(255,77,0,0.15);
          background: rgba(10,10,10,0.95);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .logo-mark {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #ff4d00, #ff8c00);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-size: 18px;
          color: white;
          letter-spacing: -1px;
          box-shadow: 0 0 20px rgba(255,77,0,0.4);
          flex-shrink: 0;
        }

        .header-text h1 {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-size: 26px;
          letter-spacing: 2px;
          text-transform: uppercase;
          background: linear-gradient(90deg, #ff4d00, #ffaa00);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
        }

        .header-text p {
          font-size: 12px;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-top: 3px;
          font-weight: 600;
        }

        .status-dot {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: #4ade80;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.8); }
        }

        .messages-area {
          flex: 1;
          overflow-y: auto;
          padding: 24px 24px 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .message {
          display: flex;
          gap: 12px;
          animation: fadeUp 0.3s ease;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .message.user {
          flex-direction: row-reverse;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 900;
          font-family: 'Barlow Condensed', sans-serif;
        }

        .avatar.apex {
          background: linear-gradient(135deg, #ff4d00, #ff8c00);
          color: white;
          box-shadow: 0 0 12px rgba(255,77,0,0.3);
        }

        .avatar.user {
          background: #222;
          color: #888;
          border: 1px solid #333;
        }

        .bubble {
          max-width: 80%;
          padding: 14px 18px;
          border-radius: 16px;
          font-size: 15px;
          line-height: 1.65;
          font-family: 'Barlow', sans-serif;
          font-weight: 400;
        }

        .bubble.apex {
          background: #141414;
          border: 1px solid rgba(255,77,0,0.15);
          color: #e8e8e8;
          border-top-left-radius: 4px;
        }

        .bubble.user {
          background: linear-gradient(135deg, #ff4d00, #ff6a00);
          color: white;
          border-top-right-radius: 4px;
          font-weight: 600;
        }

        .bubble.apex strong { color: #ff8c00; }

        .quick-prompts {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 0 24px 12px;
        }

        .qp-btn {
          background: transparent;
          border: 1px solid rgba(255,77,0,0.25);
          color: #aaa;
          padding: 7px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-family: 'Barlow', sans-serif;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.3px;
        }

        .qp-btn:hover {
          border-color: #ff4d00;
          color: #ff4d00;
          background: rgba(255,77,0,0.06);
          transform: translateY(-1px);
        }

        .input-area {
          padding: 16px 24px 24px;
          border-top: 1px solid rgba(255,77,0,0.1);
          background: rgba(10,10,10,0.95);
          backdrop-filter: blur(10px);
        }

        .input-row {
          display: flex;
          gap: 12px;
          align-items: flex-end;
          background: #141414;
          border: 1px solid rgba(255,77,0,0.2);
          border-radius: 16px;
          padding: 12px 14px;
          transition: border-color 0.2s;
        }

        .input-row:focus-within {
          border-color: rgba(255,77,0,0.5);
        }

        textarea {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #e8e8e8;
          font-size: 15px;
          font-family: 'Barlow', sans-serif;
          font-weight: 400;
          resize: none;
          line-height: 1.5;
          max-height: 120px;
          overflow-y: auto;
        }

        textarea::placeholder { color: #444; }

        .send-btn {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #ff4d00, #ff8c00);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
          box-shadow: 0 0 16px rgba(255,77,0,0.3);
        }

        .send-btn:hover:not(:disabled) { transform: scale(1.05); box-shadow: 0 0 24px rgba(255,77,0,0.5); }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .typing-indicator {
          display: flex;
          gap: 4px;
          align-items: center;
          padding: 4px 0;
        }

        .typing-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ff4d00;
          animation: typing 1.2s infinite;
        }

        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }

        .footer-note {
          text-align: center;
          font-size: 11px;
          color: #333;
          margin-top: 10px;
          letter-spacing: 0.5px;
          font-weight: 600;
          text-transform: uppercase;
        }
      `}</style>

      <div className="bg-grid" />
      <div className="glow-orb" />
      <div className="glow-orb-2" />

      <div className="chat-container">
        {/* Header */}
        <div className="header">
          <div className="logo-mark">AX</div>
          <div className="header-text">
            <h1>APEX</h1>
            <p>Elite AI Fitness Coach</p>
          </div>
          <div className="status-dot">
            <div className="dot" />
            Live
          </div>
        </div>

        {/* Messages */}
        <div className="messages-area">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.role === "user" ? "user" : ""}`}>
              <div className={`avatar ${msg.role === "user" ? "user" : "apex"}`}>
                {msg.role === "user" ? "U" : "AX"}
              </div>
              <div
                className={`bubble ${msg.role === "user" ? "user" : "apex"}`}
                dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
              />
            </div>
          ))}

          {loading && (
            <div className="message">
              <div className="avatar apex">AX</div>
              <div className="bubble apex">
                <div className="typing-indicator">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        {messages.length <= 1 && (
          <div className="quick-prompts">
            {quickPrompts.map((p, i) => (
              <button key={i} className="qp-btn" onClick={() => { setInput(p.replace(/ [^\s]+$/, "")); inputRef.current?.focus(); }}>
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="input-area">
          <div className="input-row">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask APEX anything about fitness, nutrition, or performance..."
              rows={1}
            />
            <button className="send-btn" onClick={sendMessage} disabled={loading || !input.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <div className="footer-note">Powered by APEX AI · Premium Fitness Intelligence</div>
        </div>
      </div>
    </div>
  );
}

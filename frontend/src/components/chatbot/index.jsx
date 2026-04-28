// src/components/chatbot/index.jsx
import { useState } from "react"
import ChatHeader from "./ChatHeader"
import ChatMessages from "./ChatMessages"
import ChatInput from "./ChatInput"
import QuickReplies from "./QuickReplies"
import { SESSION_ID, INITIAL_MESSAGE } from "../../constants/chatConfig"
import { sendChatMessage } from "../../api/chatApi"

const ERROR_MESSAGE = {
  role: "bot",
  text: "Sorry, we don't have any options that match. Leave a message and our admin will contact you!"
}

export default function PitchupChatbot() {
    const [open, setOpen] = useState(false)
    const [messages, setMessages] = useState([INITIAL_MESSAGE])
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)

    const sendMessage = async (text) => {
        const userText = text || input.trim()
        if (!userText || loading) return

        setMessages(prev => [...prev, { role: "user", text: userText }])
        setInput("")
        setLoading(true)

        try {
            const reply = await sendChatMessage(userText, SESSION_ID)
            setMessages(prev => [...prev, { role: "bot", text: reply }])
        } catch {
            setMessages(prev => [...prev, ERROR_MESSAGE])
        }

        setLoading(false)
    }

    return (
        <>
            <style>{`
                @keyframes bounce {
                0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
                30% { transform: translateY(-6px); opacity: 1; }
                }
                @keyframes slideUp {
                from { opacity: 0; transform: translateY(20px) scale(0.95); }
                to { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.08); }
                }
            `}</style>

            {/* Floating Button */}
            <div onClick={() => setOpen(!open)} style={{
                position: "fixed", bottom: 24, right: 24,
                width: 56, height: 56, background: "#ea580c",
                borderRadius: "50%", display: "flex",
                alignItems: "center", justifyContent: "center",
                cursor: "pointer", zIndex: 9999,
                boxShadow: "0 4px 20px rgba(234,88,12,0.4)",
                animation: open ? "none" : "pulse 3s infinite"
            }}>
                <span style={{ fontSize: 22 }}>{open ? "✕" : "💬"}</span>
            </div>

        {/* Chat Window */}
            {open && (
                <div style={{
                    position: "fixed", bottom: 90, right: 24,
                    width: 360, height: 560, background: "#fff",
                    borderRadius: 20, overflow: "hidden",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                    display: "flex", flexDirection: "column",
                    zIndex: 9998, animation: "slideUp 0.25s ease",
                    fontFamily: "'Segoe UI', system-ui, sans-serif"
                    }}>
                        <ChatHeader onClose={() => setOpen(false)} />
                        <ChatMessages messages={messages} loading={loading} />
                        {messages.length <= 1 && !loading && (
                            <QuickReplies onSelect={sendMessage} />
                        )}
                    <ChatInput
                        input={input}
                        setInput={setInput}
                        onSend={sendMessage}
                        loading={loading}
                    />
                </div>
            )}
        </>
    )
}
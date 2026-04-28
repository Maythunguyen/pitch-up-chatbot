const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000"

export async function sendChatMessage(message, sessionId) {
    const res = await fetch(`${BACKEND_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id: sessionId })
    })
    
    if (!res.ok) {
        throw new Error(`Server error: ${res.status}`)
    }
    
    const data = await res.json()
    return data.reply
}
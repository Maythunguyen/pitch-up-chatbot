export default function ChatInput({ input, setInput, onSend, loading }) {
    return (
        <div style={{
            padding: "12px 14px",
            borderTop: "1px solid #f0f0f0",
            display: "flex", gap: 8,
            background: "#fff"
            }}>
            <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && onSend()}
                placeholder="Ask about venues, pricing, availability..."
                disabled={loading}
                style={{
                flex: 1, border: "1.5px solid #f0f0f0",
                borderRadius: 24, padding: "9px 14px",
                fontSize: 13, outline: "none",
                background: "#fafafa"
                }}
                onFocus={e => e.target.style.borderColor = "#ea580c"}
                onBlur={e => e.target.style.borderColor = "#f0f0f0"}
            />
            <button
                onClick={onSend}
                disabled={loading || !input.trim()}
                style={{
                width: 38, height: 38,
                background: loading || !input.trim() ? "#ffd4c2" : "#ea580c",
                border: "none", borderRadius: "50%",
                color: "#fff", fontSize: 16,
                cursor: loading || !input.trim() ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center",
                justifyContent: "center", flexShrink: 0
                }}
            >➤</button>
        </div>
    )
}
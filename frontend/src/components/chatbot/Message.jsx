export default function Message({ msg }) {
    const isUser = msg.role === "user"

    return (
        <div style={{
            display: "flex",
            justifyContent: isUser ? "flex-end" : "flex-start",
            marginBottom: 12, gap: 8, alignItems: "flex-end"
        }}>
            {!isUser && (
                <div style={{
                width: 30, height: 30, borderRadius: "50%",
                background: "#ea580c",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 14, flexShrink: 0
                }}>🏆</div>
            )}
            <div style={{
                maxWidth: "75%",
                background: isUser ? "#ea580c" : "#f8f8f8",
                color: isUser ? "#fff" : "#1a1a1a",
                borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                padding: "10px 14px", fontSize: 13,
                lineHeight: 1.6, whiteSpace: "pre-wrap",
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)"
            }}>
                {msg.text}
            </div>
        </div>
    )
}
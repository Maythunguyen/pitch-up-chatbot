export default function TypingIndicator() {
    return (
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", marginBottom: 12 }}>
            <div style={{
                width: 30, height: 30, borderRadius: "50%",
                background: "#ea580c",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 14
            }}>🏆</div>
            <div style={{
                background: "#f8f8f8",
                borderRadius: "16px 16px 16px 4px",
                padding: "12px 16px",
                display: "flex", gap: 4, alignItems: "center"
            }}>
                {[0, 1, 2].map(i => (
                    <div key={i} style={{
                        width: 7, height: 7, borderRadius: "50%",
                        background: "#ea580c", opacity: 0.4,
                        animation: `bounce 1.2s ${i * 0.2}s infinite`
                    }} />
                ))}
            </div>
        </div>
    )
}
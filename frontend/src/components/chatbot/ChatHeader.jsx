export default function ChatHeader({ onClose }) {
    return (
        <div style={{
        background: "#ea580c",
        padding: "16px 18px",
        display: "flex", alignItems: "center",
        justifyContent: "space-between"
        }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                width: 38, height: 38,
                background: "rgba(255,255,255,0.2)",
                borderRadius: "50%",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 18
                }}>🏆</div>
                <div>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                        PitchUp Assistant
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>
                        🟢 Powered by PitchUp AI
                    </div>
                </div>
            </div>
            <span
                onClick={onClose}
                style={{ color: "#fff", cursor: "pointer", fontSize: 18 }}
            >✕</span>
        </div>
    )
}
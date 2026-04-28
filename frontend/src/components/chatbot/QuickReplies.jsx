import { QUICK_REPLIES } from "../../constants/chatConfig"

export default function QuickReplies({ onSelect }) {
    return (
        <div style={{
            padding: "8px 14px",
            display: "flex", flexWrap: "wrap", gap: 6,
            background: "#fafafa",
            borderTop: "1px solid #f0f0f0"
        }}>
            {QUICK_REPLIES.map((q, i) => (
                <button
                    key={i}
                    onClick={() => onSelect(q)}
                    style={{
                        background: "#fff",
                        border: "1px solid #ffd4c2",
                        borderRadius: 20, padding: "5px 12px",
                        fontSize: 11, color: "#ea580c",
                        cursor: "pointer", fontWeight: 500
                    }}
                    onMouseOver={e => e.target.style.background = "#fff7ed"}
                    onMouseOut={e => e.target.style.background = "#fff"}
                    >
                    {q}
                </button>
            ))}
        </div>
    )
}
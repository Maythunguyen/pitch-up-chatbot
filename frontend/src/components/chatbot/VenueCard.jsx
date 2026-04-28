export default function VenueCard({ venue }) {
    return (
        <div style={{
            background: "#fff",
            border: "1px solid #ffe5d9",
            borderRadius: 12,
            padding: "12px 14px",
            marginTop: 8,
            fontSize: 13,
            boxShadow: "0 2px 8px rgba(234,88,12,0.08)"
        }}>
            <div style={{ fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>
                {venue.name}
            </div>
            <div style={{ color: "#666", marginBottom: 6, fontSize: 12 }}>
                {venue.suburb} · {venue.sports.join(" / ")} · {venue.indoor ? "Indoor " : "Outdoor"}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{
                        background: "#fff7ed", color: "#ea580c",
                        borderRadius: 6, padding: "3px 8px",
                        fontWeight: 700, fontSize: 13
                    }}>
                        ${venue.price_per_hour}/hr
                </span>
                {venue.bookable ? (
                    <button style={{
                        background: "#ea580c", color: "#fff",
                        border: "none", borderRadius: 6,
                        padding: "5px 12px", fontSize: 12,
                        fontWeight: 600, cursor: "pointer"
                    }}>
                        Book Now →
                    </button>
                    ) : (
                    <span style={{ color: "#999", fontSize: 11 }}>Enquire only</span>
                )}
            </div>
        </div>
    )
}
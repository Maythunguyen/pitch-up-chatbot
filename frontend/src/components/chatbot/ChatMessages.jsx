import { useRef, useEffect } from "react"
import Message from "./Message"
import TypingIndicator from "./TypingIndicator"

export default function ChatMessages({ messages, loading }) {
    const bottomRef = useRef(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages, loading])

  return (
        <div style={{
            flex: 1, overflowY: "auto",
            padding: "16px 14px",
            background: "#fafafa"
        }}>
            {messages.map((msg, i) => (
                <Message key={i} msg={msg} />
            ))}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
        </div>
    )
}
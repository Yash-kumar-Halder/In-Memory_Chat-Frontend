import { useEffect, useState } from "react";
import { getMessages, sendMessage } from "../api/chatApi";
import type { Message } from "../types/chat";

interface Props {
    roomId: string;
    userId: string;
}

export default function ChatRoom({ roomId, userId }: Props) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [content, setContent] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchMessages = async () => {
            const data = await getMessages(roomId);
            if (isMounted) {
                setMessages(data);
            }
        };

        fetchMessages();

        const interval = setInterval(fetchMessages, 2000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [roomId]);

    const handleSend = async () => {
        if (!content) return;

        await sendMessage(roomId, userId, content);
        setContent("");
    };

    return (
        <div>
            <h3>Room: {roomId}</h3>

            <div style={{ marginBottom: 20 }}>
                {messages.map((msg) => (
                    <div key={msg.id}>
                        <strong>{msg.senderId}</strong>: {msg.content}
                    </div>
                ))}
            </div>

            <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type message..."
            />
            <button onClick={handleSend}>Send</button>
        </div>
    );
}

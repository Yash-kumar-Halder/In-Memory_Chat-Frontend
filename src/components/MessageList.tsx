import type { Message } from "../types/chat";

interface Props {
    messages: Message[];
}

export default function MessageList({ messages }: Props) {
    console.log(messages)
    return (
        <div>
            {messages.map((msg) => (
                <div key={msg.id}>
                    <strong>{msg.senderId}</strong>: {msg.content}
                </div>
            ))}
        </div>
    );
}

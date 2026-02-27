import { useState } from "react";
import { createRoom, joinRoom } from "../api/chatApi";
import type { Room } from "../types/chat";

interface Props {
    userId: string;
    onRoomJoined: (room: Room) => void;
}

export default function RoomAccess({ userId, onRoomJoined }: Props) {
    const [roomIdInput, setRoomIdInput] = useState("");

    const handleCreate = async () => {
        const room = await createRoom();
        await joinRoom(room.id, userId);
        onRoomJoined(room);
    };

    const handleJoin = async () => {
        if (!roomIdInput) return;
        await joinRoom(roomIdInput, userId);
        onRoomJoined({ id: roomIdInput });
    };

    return (
        <div>
            <h3>Create or Join Room</h3>

            <button onClick={handleCreate}>Create New Room</button>

            <div style={{ marginTop: 20 }}>
                <input
                    placeholder="Enter Room ID"
                    value={roomIdInput}
                    onChange={(e) => setRoomIdInput(e.target.value)}
                />
                <button onClick={handleJoin}>Join Room</button>
            </div>
        </div>
    );
}

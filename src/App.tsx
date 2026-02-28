import { useState } from "react";
import CreateUser from "./components/CreateUser";
import RoomAccess from "./components/RoomAccess";
import ChatRoom from "./components/ChatRoom";
import type { User, Room } from "./types/chat";

export default function App() {
    const [user, setUser] = useState<User | null>(null);
    const [room, setRoom] = useState<Room | null>(null);

    return (
        <div style={{ padding: 20 }}>
            <h2 className="text-center text-4xl" >In-Memory Chat App</h2>

            {!user && <CreateUser onUserCreated={setUser} />}

            {user && !room && (
                <RoomAccess userId={user.id} onRoomJoined={setRoom} />
            )}

            {user && room && <ChatRoom roomId={room.id} userId={user.id} />}
        </div>
    );
}

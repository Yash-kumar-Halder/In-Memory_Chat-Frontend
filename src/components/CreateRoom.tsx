import { createRoom } from "../api/chatApi";
import type { Room } from "../types/chat";

interface Props {
    onRoomCreated: (room: Room) => void;
}

export default function CreateRoom({ onRoomCreated }: Props) {
    const handleCreate = async () => {
        const room = await createRoom();
        onRoomCreated(room);
    };

    return (
        <div>
            <h3>Create Room</h3>
            <button onClick={handleCreate}>Create Room</button>
        </div>
    );
}

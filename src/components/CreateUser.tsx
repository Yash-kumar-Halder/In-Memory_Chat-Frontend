import { useState } from "react";
import { createUser } from "../api/chatApi";
import type { User } from "../types/chat";

interface Props {
    onUserCreated: (user: User) => void;
}

export default function CreateUser({ onUserCreated }: Props) {
    const [name, setName] = useState("");

    const handleCreate = async () => {
        if (!name) return;
        const user = await createUser(name);
        onUserCreated(user);
    };

    return (
        <div>
            <h3>Create User</h3>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
            />
            <button onClick={handleCreate}>Create</button>
        </div>
    );
}

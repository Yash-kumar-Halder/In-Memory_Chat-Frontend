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
            <h3 className="py-2 text-lg">Create User</h3>
            <div className="flex items-center gap-3">
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter name"
                    className="border border-neutral-700 rounded-md px-2 py-0.5 text-lg outline-0"
                />
                <button
                    onClick={handleCreate}
                    className="bg-white text-black px-4 py-1 rounded-sm"
                >
                    Create
                </button>
            </div>
        </div>
    );
}

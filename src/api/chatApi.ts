const BASE_URL = "http://localhost:3000";

export async function createUser(name: string) {
    const res = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
    });
    return res.json();
}

export async function createRoom() {
    const res = await fetch(`${BASE_URL}/rooms`, {
        method: "POST",
    });
    return res.json();
}

export async function joinRoom(roomId: string, userId: string) {
    const res = await fetch(`${BASE_URL}/rooms/${roomId}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
    });
    return res.json();
}

export async function sendMessage(
    roomId: string,
    userId: string,
    content: string,
) {
    const res = await fetch(`${BASE_URL}/rooms/${roomId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, content }),
    });
    return res.json();
}

export async function getMessages(roomId: string) {
    const res = await fetch(`${BASE_URL}/rooms/${roomId}/messages`);
    return res.json();
}

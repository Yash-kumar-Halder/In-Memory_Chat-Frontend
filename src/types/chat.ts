export interface User {
    id: string;
    name: string;
}

export interface Room {
    id: string;
}

export interface Message {
    id: string;
    senderId: string;
    content: string;
    createdAt: string;
}

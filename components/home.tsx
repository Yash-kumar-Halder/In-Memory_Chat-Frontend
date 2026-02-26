import axios from "axios";
import { useState } from "react";

const Home = () => {
    const [userData, setUserData] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:3000/users", {
                name: userData,
            });

            console.log(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="w-full h-screen flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="w-125 flex flex-col gap-2 border border-neutral-700 p-4 rounded-lg"
            >
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    onChange={(e) => setUserData(e.target.value)}
                    value={userData}
                    className="bg-neutral-700 rounded-md px-2 py-0.5 text-lg"
                />
                <button
                    type="submit"
                    className="border border-neutral-700 rounded-sm w-fit px-4 py-1 mx-auto bg-white text-black active:scale-95"
                >
                    Create user
                </button>
            </form>
        </div>
    );
};

export default Home;

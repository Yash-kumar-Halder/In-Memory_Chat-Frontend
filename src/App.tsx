import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../components/home.tsx";
import "./App.css";

function App() {
    return (
        <BrowserRouter>
        <nav>Navigation</nav>
            <Routes>
                <Route index element={<Home />} />
                <Route></Route>
                <Route></Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;

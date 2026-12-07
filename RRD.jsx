import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Dashboared } from "./pages/Dashboared";

// 2. Create ypur custom 404 Error component
function PageFound() {
    return (
        <div 
        className="fyc"
        style={{ color: "orange", minHeight: "calc(100dvh - 5rem"}}
        >
            <h2> 404 - Page Not Found</h2>
            <p className="fs2">The page you are looking for does not exist.</p>

            <Link to="/" className="fs2" style ={{ fontWeight: "bold"}}>
            Go back Home
            </Link>
        </div>
    );
}

export function RRD() {
    return <div className="bg5">
        <BrowserRouter>
            <nav className="hf bg4 p2 box2">
                <Link to="/" className="sp3 fs3">Home</Link>
                <Link to="/about" className="sp3 fs3">About</Link>
                <Link to="/contact" className="sp3 fs3">Contact</Link>
                <Link to="/dashboared" className="sp3 fs3">Dashboared</Link>
            </nav>
        </div>
}
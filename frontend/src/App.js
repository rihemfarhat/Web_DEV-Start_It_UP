import React, { useState } from "react";
import './App.css';
import Navbarr from './pages/navbar';
import NetworkBackground from "./pages/NetworkBackground";
import TextGradient from './pages/gradient';
import TextGradientt from './pages/gradient2';
import ContactUs from './pages/contactus';
import Register from "./pages/Register";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import AboutUs from "./pages/AboutUs";
import EventPage from "./pages/EventPage";
import Advice from "./pages/Advice";
import logo from './assets/images/start-it-up-high-resolution-logo-grayscale-transparent (1).png';
import { ImGithub } from "react-icons/im";
import Home from './pages/Home'

function App() {
    const [currentPage, setCurrentPage] = useState(""); // État pour la page active
    const [isAuthenticated, setIsAuthenticated] = useState(false); // État pour l'authentification

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
        setCurrentPage("home"); // Redirige vers la page d'accueil après connexion
    };

    const renderPage = () => {
        if (!isAuthenticated) {
            // Rendu des pages Login et Register avant authentification
            if (currentPage === "login") {
                return <Login onLoginSuccess={handleLoginSuccess} />;
            }
            if (currentPage === "register") {
                return <Register onSignInClick={() => setCurrentPage("login")} />;
            }
            // Page par défaut avec les boutons si aucune page spécifique n'est choisie
            return (
                <div className="login-register-background">
                    <NetworkBackground/>
                    <TextGradient /> {/* Appel à TextGradient avant authentification */}
                    <div className="top-right-buttons">
                        <button className="styled-button" onClick={() => setCurrentPage("login")}>Login</button>
                        <button className="styled-button" onClick={() => setCurrentPage("register")}>Sign Up</button>
                    </div>
                </div>
            );
        }

        // Rendu des fonctionnalités après connexion
        switch (currentPage) {
            case "careers":
                return <Jobs /> ;
            case "aboutus":
                return <AboutUs />;
            case "events":
                return <EventPage />;
            case "advice":
                return <Advice />;
            case "home":
                return <Home/>;
                
            default:
                return (
                    <>
                        
                        <TextGradientt /> {/* Appel à TextGradientt après authentification */}
                    </>
                );
        }
    };

    return (
        <div className="App">
            {/* Barre de navigation après connexion */}
            {isAuthenticated && (
                <div className="barre">
                    <img className="petitlogo" src={logo} alt="Logo" />
                    <Navbarr
                        className="Navbarr"
                        setShowRegister={() => setCurrentPage("register")}
                        setShowCareers={() => setCurrentPage("careers")}
                        setShowAboutUs={() => setCurrentPage("aboutus")}
                        resetHomePage={() => setCurrentPage("home")}
                        setShowEventPage={() => setCurrentPage("events")}
                        setShowAdvice={() => setCurrentPage("advice")}
                    />
                </div>
            )}
            {/* Rendu principal */}
            {renderPage()}
            {/* Footer après connexion */}
            {isAuthenticated && (
                <footer>
                    
                    <ContactUs className3="imgg" className1="info" className2="nav" />
                </footer>
            )}
        </div>
    );
}

export default App;

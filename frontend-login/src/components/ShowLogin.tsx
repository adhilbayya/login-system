import { useState } from "react";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";

export default function ShowLogin() {
  const [showLogin, setShowLogin] = useState(true);
  return (
    <div>
      {showLogin ? (
        <LoginPage switchPage={() => setShowLogin(false)} />
      ) : (
        <SignupPage switchPage={() => setShowLogin(true)} />
      )}
    </div>
  );
}

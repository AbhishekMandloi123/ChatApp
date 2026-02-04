import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [theme, setTheme] = useState("");
  const navigate = useNavigate();

  const handleThemeChange = (event) => {
    setTheme(event.target.value);
    localStorage.setItem("chatKaroTheme", event.target.value);
    document.documentElement.setAttribute("data-theme", event.target.value);
  };

  useEffect(() => {
    const currentTheme = localStorage.getItem("chatKaroTheme");
    document.documentElement.setAttribute("data-theme", currentTheme);
    setTheme(currentTheme);
  }, []);

  return (
    <>
      <div className="bg-primary flex justify-between px-5 py-2">
        <h1>ChatKaro</h1>

        <div className="bg-primary text-bg-primary px-4 py-2 flex justify-between items-center">
          <div className="flex gap-6">
            <Link
              to={"/"}
              className="text-decoration-none flex items-center gap-2 text-white "
            >
              {/* <IoHomeOutline /> */}
              🏠 Home
            </Link>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/login")}
              className="flex py-2 px-4 rounded-2xl font-bold bg-primary text-bg-primary"
            >
              🔑 LogIn
            </button>
            <button
              onClick={() => navigate("/register")}
              className="flex py-2 px-4 rounded-2xl font-bold bg-primary text-bg-primary "
            >
              🔐Register
            </button>
          </div>
          <select
            name="theme"
            id="theme"
            className="select"
            onChange={handleThemeChange}
            value={theme}
          >
            <option value="">Default</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="claude">Claude</option>
            <option value="spotify">Spotify</option>
            <option value="vscode">VSCode</option>
            <option value="black">Black</option>
            <option value="corporate">Corporate</option>
            <option value="ghibli">Ghibli</option>
            <option value="gourmet">Gourmet</option>
            <option value="luxury">Luxury</option>
            <option value="mintlify">Mintlify</option>
            <option value="pastel">Pastel</option>
            <option value="perplexity">Perplexity</option>
            <option value="shadcn">Shadcn</option>
            <option value="slack">Slack</option>
            <option value="soft">Soft</option>
            <option value="valorant">Valorant</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default Navbar;
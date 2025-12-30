import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <nav className="z-50 top-0 mt-2 left-0 right-0">
      <div className="container px-3">
        <div className="border flex justify-between px-2 py-3 items-center">
          <div>
            <a href="/" className="text-white">
              <span className="font-bold text-yellow-400 mr-2">Chella</span>
              PowerApp
            </a>
          </div>

          <div className="flex gap-5 ml-[170px] tracking-wide">
            <Button
              variant="hero"
              className="border-2 border-yellow-400 text-yellow-400 bg-transparent hover:bg-yellow-400 hover:text-black"
              size="sm"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>

            <Button
              variant="hero"
              className="border-yellow-400 hover:text-yellow-400 hover:bg-transparent"
              size="sm"
              onClick={() => navigate("/Register")}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

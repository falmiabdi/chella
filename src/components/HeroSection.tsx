import React from 'react';
import { Button } from './ui/button';


import { ArrowRight } from "lucide-react";

import { useNavigate } from 'react-router-dom';
const HeroSection = () => {
  const navigate=useNavigate();
  return (
    <div className="mt-10 ">
      <div className=" mx-10  px-80 tracking-wide justify-center  items-center ">
        <h1 className=" font-bold text-4xl text-center ">
          Turn Every Action Into{" "}
        </h1>
        <span className="text-yellow-300 font-bold text-4xl text-center ">
          Reward
        </span>
      </div>
      <div className="mt-4 mx-30 ">
        <p className=" pl-20 -tracking-tight  text-wrap text-gray-400 leading-tight">
          Earn bonous, complete tasks,andd grow your network with chella. The
          execlusive financial membership for the rewards generation{" "}
        </p>
      </div>
      <div className="mt-10  justify-center mx-85  flex gap-5 ">
        <Button
          variant="hero"
        
          className=" px-5 py-4 hover:border-2 border-yellow-400 hover:text-yellow-400 hover:bg-transparent"
          size="sm"
          onClick={() => navigate("/register")}
          
        >
          Get Started
          <ArrowRight/>
        </Button>
        <Button
          variant="hero"
          className="  px-2.5 py-4 border-1 border-yellow-400 text-yellow-400  hover:bg-yellow-400 hover:text-black  bg-transparent "
          size="sm"
          onClick={() => navigate("/FormLogin")}
        >
          Login to account
        </Button>
      </div>
    </div>
  );
}

export default HeroSection;

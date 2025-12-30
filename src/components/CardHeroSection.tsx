import React from 'react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import { Database, Users2Icon, Zap } from "lucide-react";
import {
  Card,

  CardContent,
  
} from "@/components/ui/card";
const CardHeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="mt-10  flex flex-col">
      <h1 className=" text-center tracking-tight text-3xl">
        {" "}
        why choose Chella?
      </h1>
      <div className=" flex gap-6 mt-10 p-10 ">
        <Card className="bg-[#1b1a1a] border border-[#424040] p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Icon Box */}
            <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <Database className="w-6 h-6 text-yellow-400" />
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-white">
              100 ETB Signup Bonus
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              Get credited instantly when you register and start earning
              immediately.
            </p>
          </CardContent>
        </Card>
        <Card className="bg-[#1b1a1a] border border-[#424040]  p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Icon Box */}
            <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <Users2Icon className="w-6 h-6 text-yellow-400" />
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-white">
              20 ETB per Referal
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              Share your code and earm rewards for every freind who joins
              chella.
            </p>
          </CardContent>
        </Card>
        <Card className="bg-[#1b1a1a] border border-[#424040]  p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Icon Box */}
            <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              <Zap className="w-6 h-6 text-yellow-400" />
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold text-white">
              Daily Reward Tasks
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              Complete simple tasks daily and watch your balance grow
              effortlessly.
            </p>
          </CardContent>
        </Card>
      </div>
      {/* the lower card of button  */}
      <div className=" flex gap-5 justify-center items-center mt-15">
        <Card className="bg-[#1b1a1a] border border-[#424040]  p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Title */}
            <h3 className="text-lg font-semibold text-yellow-300">50K+</h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              Active users
            </p>
          </CardContent>
        </Card>
        <Card className="bg-[#1b1a1a] border border-[#424040]  p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Title */}
            <h3 className="text-lg font-semibold text-yellow-300">500K+</h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              ETB Distributed
            </p>
          </CardContent>
        </Card>
        <Card className="bg-[#1b1a1a] border border-[#424040]  p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Title */}
            <h3 className="text-lg font-semibold text-white">3</h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              Currencies Supported
            </p>
          </CardContent>
        </Card>
        <Card className="bg-[#1b1a1a] border border-[#424040]  p-5 rounded-xl shadow-sm hover:shadow-md transition-all">
          <CardContent className="flex flex-col gap-3 p-0">
            {/* Title */}
            <h3 className="text-lg font-semibold text-yellow-300">99%</h3>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-relaxed">
              User Satisfaction
            </p>
          </CardContent>
        </Card>
      </div>
      {/* Ready To start Earning? */}
      <div className=" mt-10 justify-center items-center flex flex-col gap-2 ">
        <h2 className="text-lg text-white">Ready To start Earning?</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Join thousand of users aleardy rewarded by chella
        </p>
        <Button
          variant="hero"
          className=" px-5 py-4 hover:border-2 border-yellow-400 hover:text-yellow-400 hover:bg-transparent"
          size="sm"
          onClick={() => navigate("/signUp")}
        >
          Create Your Acount Now
        </Button>
      </div>
    </section>
  );
}

export default CardHeroSection;

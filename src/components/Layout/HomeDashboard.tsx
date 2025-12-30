import React from 'react';
  import { BellRingIcon } from 'lucide-react';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Database } from "lucide-react";
const HomeDashboard = () => {
  return (
    <div className="w-full  mb-4">
      {/* like navabar */}
     
      <div className="flex flex-col  gap-1">
        <h1 className=" text-white text-left items-center mt-2 justify-left  font-bold text-xl">
          WelCome Back,ChellaUser
        </h1>
        <div className=" flex space-x-5 justify-start  m-2 not-[]:mt-2">
          <div className="">
            {/* how to decrease the size of card */}
            <Card className="bg-[#3A2F00] flex flex-row  border border-[#5A4A00] p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>
          {/* card-2 */}
          <div>
            <Card className="bg-[#00401A] flex flex-row  border border-[#005A22] p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>

          <div>
            <Card className="bg-[#0A1A3A] flex flex-row  border border-[#5A4A00] p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>
        </div>

        {/* statistics card  */}

        <div className=" flex space-x-5 justify-start m-2 not-[]:mt-2">
          <div className="">
            {/* how to decrease the size of card */}
            <Card className="bg-[#1b1a1a] flex flex-row  border border-[#5A4A00] p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>

          <div>
            <Card className="bg-[#1b1a1a] flex flex-row  border border-[#5A4A00] p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>

          <div>
            <Card className="bg-[#1b1a1a] flex flex-row  border border-[#5A4A00] p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>
        </div>
        {/* recent tractions */}
        <div className=" flex flex-col space-x-5 justify-start  m-2 mt-2 not-[]:mt-2">
          <h1 className=" text-left p-2 font-bold text-white ">
            Recent Transactions
          </h1>
          <div className="m-2">
            {/* how to decrease the size of card */}
            <Card className="bg-[#1b1a1a]flex flex-row  border border-[#5A4A00] justify-between p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>

          <div className="m-2">
            <Card className="bg-[#1b1a1a]flex flex-row  border border-[#5A4A00] justify-between p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>

          <div className="m-2">
            <Card className="bg-[#1b1a1a] flex flex-row  border border-[#5A4A00] justify-between  p-5 rounded-xl shadow-sm hover:shadow-md transition-all ">
              <div>
                <p className="text-sm text-gray-400">Total Balance</p>
                <p className="text-yellow-300 font-bold">120 ETB</p>
                <p className="text-sm text-gray-400">
                  Avaliable for withdrawal
                </p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#555652] flex items-center justify-center">
                <Database className="w-16 h-6 text-yellow-400" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeDashboard;

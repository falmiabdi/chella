import { BellIcon } from 'lucide-react';
import React from 'react';

const Header = () => {
  return (
  
    <div className="flex bg-gray-800 justify-between px-6 py-3 items-center">
      <div className="text-white font-bold">
        Balance: <span className="text-yellow-500">$100.00</span>
      </div>
      <div className="flex gap-4 items-center">
        <BellIcon className="text-gray-400 hover:text-yellow-400 cursor-pointer" />
        <select className="bg-gray-800 text-white rounded-md p-1 hover:bg-yellow-400 hover:text-black cursor-pointer">
          <option value="en">usd</option>   
          <option value="es">eth</option>
          <option value="fr">lar</option>
        </select>
        <div className="flex items-center gap-2">
          <img
            src="/profile.jpg"
            alt="Profile" 
            className="w-8 h-8 rounded-full cursor-pointer"
          /> 
          <div>
            <p className="font-bold ">Chella User</p>
            <p className="text-sm ">premium member</p>
          </div>
        </div>
      </div>
    </div>

  );
}

export default Header;

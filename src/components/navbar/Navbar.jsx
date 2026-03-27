import { CirclePoundSterling } from 'lucide-react';
import React from 'react';

const Navbar = ({ coin }) => {
    return (
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">BPL Dream 11</a>
            </div>
            <div className="flex-none btn">
                <div className='flex items-center gap-1'>
                    <p className='font-bold'>Coins</p>
                    <CirclePoundSterling></CirclePoundSterling>
                    <p className='font-bold'>{coin}</p>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
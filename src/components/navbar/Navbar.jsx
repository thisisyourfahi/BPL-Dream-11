import { CirclePoundSterling } from 'lucide-react';
import React from 'react';

const Navbar = () => {
    return (
        <div class="navbar bg-base-100 shadow-sm">
            <div class="flex-1">
                <a class="btn btn-ghost text-xl">BPL Dream 11</a>
            </div>
            <div class="flex-none btn">
                <div className='flex items-center gap-2'>
                    <p className='font-bold'>Coins</p>
                    <CirclePoundSterling></CirclePoundSterling>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
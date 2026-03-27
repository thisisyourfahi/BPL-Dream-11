import { Trash2 } from 'lucide-react';
import React from 'react';

const SelectedPlayerCard = ({ player, selectedplayers, setSelectedPlayers, coin, setCoin }) => {
    const handleRemovePlayer = () => {
        const newSelectedPlayers = selectedplayers.filter(pl => pl.playerName !== player.playerName);
        setSelectedPlayers([...newSelectedPlayers])
        setCoin(coin + player.price);
    }
    return (
        <div className='flex items-center justify-between border border-dotted p-4 rounded-md shadow-md'>
            <div className='flex items-center gap-2'>
                <img src={player.img} alt="" className='w-25 rounded-md shadow-2xl' />
                <div>
                    <p className='text-xl font-semibold'>{player.playerName}</p>
                    <p>{player.playerType}</p>
                    <p>Price: ${player.price}</p>
                </div>
            </div>
            <button onClick={() => {handleRemovePlayer()}} className='btn btn-circle btn-error'><Trash2></Trash2></button>
        </div>
    );
};

export default SelectedPlayerCard;
import React from 'react';
import SelectedPlayerCard from './SelectedPlayerCard';

const SelectedPlayers = ({ selectedplayers, setSelectedPlayers, coin, setCoin }) => {
    // console.log(selectedplayers);
    return (
        <div className='p-4 space-y-4'>
            {
                selectedplayers.map((player, ind) => <SelectedPlayerCard key={ind} player={player} selectedplayers={selectedplayers} setSelectedPlayers={setSelectedPlayers} coin={coin} setCoin={setCoin}></SelectedPlayerCard>)
            }
        </div>
    );
};

export default SelectedPlayers;
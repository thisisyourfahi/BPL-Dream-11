import React, { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers';
import SelectedPlayers from './SelectedPlayers';

const Players = ({ playersPromise, setCoin, coin }) => {
    const players = use(playersPromise);
    const [selected, setSelected] = useState(true);
    const [selectedPlayers, setSelectedPlayers] = useState([]);

    return (
        <div className='my-10'>
            <div className='flex items-center justify-between'>
                <h2 className='text-2xl font-semibold'>
                    {
                        selected ?
                            'Available Players' : 'Selected Players'
                    }
                </h2>
                <div>
                    <button onClick={() => setSelected(true)} className={`btn ${selected && 'bg-[#E7FE29]'}`}>Available</button>
                    <button onClick={() => setSelected(false)} className={`btn ${selected || 'bg-[#E7FE29]'}`}>Selected({selectedPlayers.length})</button>
                </div>
            </div>
            <div>
                {
                    selected ? 
                        <AvailablePlayers 
                            players={players} 
                            setCoin={setCoin} 
                            coin={coin}
                            selectedPlayers={selectedPlayers}
                            setSelectedPlayers={setSelectedPlayers}
                            >

                        </AvailablePlayers> :
                        <SelectedPlayers selectedplayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}
                            coin={coin} setCoin={setCoin}
                        >
                        </SelectedPlayers>
                }
            </div>
        </div>
    );
};

export default Players;
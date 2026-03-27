import React from 'react';
import Player from './Player';

const AvailablePlayers = ({ players, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-8'>
            {
                players.map((player, index) => {
                    return (
                        <Player key={index} player={player}
                            setCoin={setCoin}
                            coin={coin}
                            selectedPlayers={selectedPlayers}
                            setSelectedPlayers={setSelectedPlayers}
                        >

                        </Player>
                    )
                })
            }
        </div>
    );
};

export default AvailablePlayers;
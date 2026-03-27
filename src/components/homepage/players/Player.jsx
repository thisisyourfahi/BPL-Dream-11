import { CircleUser, Flag, Sword, Volleyball } from 'lucide-react';

const Player = ({ player, setCoin, coin, selectedPlayers, setSelectedPlayers }) => {
    const playerExist = selectedPlayers.some(
        pl => pl.playerName === player.playerName
    );

    const handleChoosePlayer = () => {
        if (playerExist) return;

        if (coin < player.price) {
            alert("Not enough coins");
            return;
        }

        setCoin(prev => prev - player.price);
        setSelectedPlayers(prev => [...prev, player]);
    };

    return (
        <div className="card bg-base-100 w-96 shadow-2xl">
            <figure>
                <img
                    src={player.img}
                    alt={player.playerName}
                    className='h-100' />
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                    <CircleUser></CircleUser>
                    {player.playerName}
                </h2>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-2'>
                        <Flag></Flag>
                        <p className='text-xl'>{player.playerCountry}</p>
                    </div>
                    <button className="btn">{player.playerType}</button>
                </div>
                <hr />
                <div className="space-y-1">
                    <p>Rating: <span className='font-bold'>{player.rating}</span></p>
                    <div className='flex'>
                        <p className='flex items-center gap-1'><Sword></Sword>{player.battingStyle}</p>
                        <p className='flex items-center gap-1'><Volleyball></Volleyball>{player.bowlingStyle}</p>
                    </div>
                    <div className='flex justify-between items-center'>
                        <p>Price: {player.price}</p>
                        <button onClick={() => handleChoosePlayer()}
                            className='btn' disabled={playerExist}>
                            {
                                playerExist ? "Selected" : "Choose Player"
                            }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Player;
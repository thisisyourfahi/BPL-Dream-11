import React from 'react';
import bannerMainImg from '../../assets/banner-main.png';

const Banner = () => {
    return (
        <div className="hero bg-base-300 min-h-[50vh]">
            <div className="hero-content flex-col lg:flex-row">
                <img
                    src={bannerMainImg}
                    className="rounded-lg shadow-2xl"
                />
                <div>
                    <h1 className="text-5xl font-bold">Make Your Dream Team</h1>
                    <p className="py-6">
                        Make your dream BPL team by selecting the best players in your squad. Don't forget, you only have a limited amount of money to purchase the players.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Banner;
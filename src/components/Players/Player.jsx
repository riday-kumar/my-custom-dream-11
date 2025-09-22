import React, { useState } from "react";
import user from "../../assets/user 1.png";
import flag from "../../assets/report 1.png";

const Player = ({ player, handleBalance }) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleSelect = (money) => {
    const success = handleBalance(money);
    if (success) {
      setIsSelected(true);
    }
  };

  return (
    <div className="card bg-base-100 shadow-sm p-3">
      <figure>
        <img
          className="w-96 h-96 object-cover"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body px-0 space-y-1.5">
        <div className="flex items-center gap-3">
          <img src={user} alt="" />
          <h3 className="font-semibold text-2xl">{player.player_name}</h3>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1">
            <img src={flag} alt="flag" />
            <p className="font-bold">{player.player_country}</p>
          </div>
          <div className="badge badge-ghost text-[15px] font-medium py-2">
            {player.player_role}
          </div>
        </div>
        <hr className="text-gray-200" />
        <div className="flex justify-between items-center">
          <p className="font-bold text-[18px]">Rating</p>
          <p className=" text-right  font-bold text-[18px]">
            {player.player_rating}
          </p>
        </div>
        {/* batting or bowing style */}
        {player.player_role === "Batsman" ? (
          <div className="flex justify-between items-center">
            <p className="font-bold text-[18px]">Batting Style</p>
            <p className=" text-right  font-medium text-[18px]">
              {player.batting_style}
            </p>
          </div>
        ) : player.player_role === "Bowler" ? (
          <div className="flex justify-between items-center">
            <p className="font-bold text-[18px]">Bowling Style</p>
            <p className=" text-right  font-medium text-[18px]">
              {player.bowling_style}
            </p>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <p className="font-bold text-[18px]">Batting Style</p>
              <p className=" text-right  font-medium text-[18px]">
                {player.batting_style}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <p className="font-bold text-[18px]">Bowling Style</p>
              <p className=" text-right  font-medium text-[18px]">
                {player.bowling_style}
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <p className="font-bold text-[18px]">Price : {player.price}</p>
          <button
            onClick={() => handleSelect(player.price)}
            className="btn"
            disabled={isSelected}
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;

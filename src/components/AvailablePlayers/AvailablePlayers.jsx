import React, { use } from "react";

import Player from "../Players/Player";

const AvailablePlayers = ({ playersPromise, handleBalance }) => {
  const playerData = use(playersPromise);
  console.log(playerData);
  return (
    <>
      <div className=" grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-10">
        {playerData.map((player) => (
          <Player player={player} handleBalance={handleBalance}></Player>
        ))}
      </div>
    </>
  );
};

export default AvailablePlayers;

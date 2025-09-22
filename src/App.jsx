import { Suspense, useState } from "react";
import "./App.css";

import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import AvailavbeHeading from "./components/AvailavbeHeading";

const fetchPlayers = async () => {
  const res = (await fetch("/players.json")).json();
  return res;
};
const playersPromise = fetchPlayers();

function App() {
  const [showSection, setShowSection] = useState(true);
  const [balance, setBalance] = useState(600000000);

  const handleSection = (x) => {
    setShowSection(x);
  };

  const handleBalance = (perPlayerBalance) => {
    if (balance < perPlayerBalance) {
      alert("Your Balance is Not Sufficient");
      return false;
    }
    setBalance((prev) => prev - Number(perPlayerBalance));
    return true;
  };

  return (
    <div className="max-w-11/12 mx-auto space-y-6">
      <Navbar balance={balance}></Navbar>
      <AvailavbeHeading
        handleSection={handleSection}
        showSection={showSection}
      ></AvailavbeHeading>
      {showSection ? (
        <Suspense
          fallback={
            <span className="block mx-auto loading loading-bars loading-xl"></span>
          }
        >
          <AvailablePlayers
            playersPromise={playersPromise}
            handleBalance={handleBalance}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers></SelectedPlayers>
      )}
    </div>
  );
}

export default App;

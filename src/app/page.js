"use client";
import { useState } from "react";
import Image from "next/image";

import Header from "./components/Header";
import SiteNumber from "./components/SiteNumber";
import Text from "./components/Text";
import Colors from "./components/Colors";
import Watches from "./components/Watches";
import BuyNow from "./components/BuyNow";

export default function Home() {
  //State der gemmer valgte billede
  const [selectedProductColor, setSelectedProductColor] = useState("/navy.png");

  // Funktion der opdatere state(billede) når mna trykker på et thumbnail ur
  const handleProductColorClick = (selectedProductColor) => {
    setSelectedProductColor(selectedProductColor);
  };

  return (
    <div className="grid-cols-auto mx-32 grid auto-rows-auto">
      <Header />
      <Text />
      <BuyNow />
      <Watches
        selectedProductColor={selectedProductColor}
        handleProductColorClick={handleProductColorClick}
      />
      <SiteNumber />
      <Colors
        selectedProductColor={selectedProductColor}
        handleProductColorClick={handleProductColorClick}
      />
    </div>
  );
}

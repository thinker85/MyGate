import { useState } from "react";

function SearchVehicle() {
  const [vehicleNumber, setVehicleNumber] = useState("");

  const handleSearch = () => {
    console.log(vehicleNumber);
  };

  return (
    <div>
      <h1>Search Vehicle</h1>

      <p>Enter the vehicle number to search.</p>

      <input
        type="text"
        placeholder="Enter Vehicle Number"
        value={vehicleNumber}
        onChange={(e) => setVehicleNumber(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}

export default SearchVehicle;
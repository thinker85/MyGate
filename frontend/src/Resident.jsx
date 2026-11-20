import { useState } from "react";

function Resident() {
  const [selectedBlock, setSelectedBlock] = useState("");
  const [showDetails, setShowDetails] = useState(false);

  const handleBlockClick = (block) => {
    setSelectedBlock(block);
    setShowDetails(true);
  };

  return (
    <div>
      <h1>Resident</h1>

      {!showDetails ? (
        <>
          <h3>Block B</h3>

          <button onClick={() => handleBlockClick("B1")}>B1</button>
          <button onClick={() => handleBlockClick("B2")}>B2</button>
          <button onClick={() => handleBlockClick("B3")}>B3</button>
          <button onClick={() => handleBlockClick("B4")}>B4</button>
          <button onClick={() => handleBlockClick("B5")}>B5</button>
          <button onClick={() => handleBlockClick("B6")}>B6</button>
          <button onClick={() => handleBlockClick("B7")}>B7</button>

          <br />
          <br />

          <h3>Block A</h3>

          <button onClick={() => handleBlockClick("A1")}>A1</button>
          <button onClick={() => handleBlockClick("A2")}>A2</button>
          <button onClick={() => handleBlockClick("A3")}>A3</button>
          <button onClick={() => handleBlockClick("A4")}>A4</button>
          <button onClick={() => handleBlockClick("A5")}>A5</button>
          <button onClick={() => handleBlockClick("A6")}>A6</button>
          <button onClick={() => handleBlockClick("A7")}>A7</button>
        </>
      ) : (
        <>
          <h2>Resident Details</h2>

          <p>Selected Block: {selectedBlock}</p>

          <button onClick={() => setShowDetails(false)}>
            Back
          </button>
        </>
      )}
    </div>
  );
}

export default Resident;
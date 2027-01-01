import React from "react";

function App() {
  async function getRes() {
    const res = await fetch("http://localhost:8000/");
    const data = res.json();

    data
      .then((responseData) => {
        console.log(responseData);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  return (
    <div>
      <button type="button" onClick={() => getRes()}>
        send
      </button>
    </div>
  );
}
export default App;

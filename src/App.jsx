import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
// import NewProduct from "./components/NewProduct";

function App() {
 

  const [count, setCount] = useState(0);

  function decreaseHandler() {
    setCount(count - 1);
  }
  function increaseHandler() {
    setCount(count + 1);
  }

  function resetHandler() {
    setCount(0);
  }

  return (
    <div className="h-[100vh] w-[100%] bg-cyan-950 flex justify-center items-center flex-col">
      <h1 className="text-center text-[25px] text-white">increament & Decreament</h1>
      <div className="flex bg-cyan-50 m-[20px] cursor-pointer">
        <div className="text-[26px] p-[30px] border-r font-[800]">
          <button onClick={decreaseHandler}className="cursor-pointer">-</button>
        </div>

        <div className="text-[26px] font-[800] p-[30px]">{count}</div>

        <div className="text-[26px] p-[30px] border-l font-[800]">
          <button onClick={increaseHandler} className="cursor-pointer">+</button>
        </div>
      </div>
      <button
        className="py-[20px] px-[35px] rounded-2xl bg-zinc-50 cursor-pointer"
        onClick={resetHandler}
      >
        Reset
      </button>
    </div>

    // <div className="align-middle flex">
    //   <h1 className="text-5xl font-bold text-red-500">Tailwind Working 🚀</h1>
    //   <h2 className="text-yellow-300 text-[36px]">hello world</h2>
    //   <NewProduct onA={Ahandler} />
    // </div>
  );
}

export default App;

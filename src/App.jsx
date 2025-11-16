import { useState } from "react";
import "./App.css";

function App() {
  const [newClr, setClr] = useState("black");

  return (
    <div className="w-full h-screen relative flex justify-center items-center" style={{backgroundColor:newClr}}>
      <div className="rounded-md bg-white h-20 w-4/5 absolute bottom-10 flex justify-around items-center">
        <button onClick = {() => {setClr("violet")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-violet-800">color</button>
        <button onClick = {() => {setClr("indigo")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-indigo-600">color</button>
        <button onClick = {() => {setClr("blue")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-blue-400">color</button>
        <button onClick = {() => {setClr("green")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-green-600">color</button>
        <button onClick = {() => {setClr("yellow")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-yellow-400">color</button>
        <button onClick = {() => {setClr("orange")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-orange-400">color</button>
        <button onClick = {() => {setClr("red")}} className="cursor-pointer rounded-md px-2 py-1.5 bg-red-600">color</button>
      </div>
    </div>
  );
}

export default App;

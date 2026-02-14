import React, { useState } from "react";
import NoteCreate from "./Note/NoteCreate";
import DisplayNote from "./DisplayNote/DisplayNote";
const Home = () => {
  const [Data, setData] = useState([])
  return (
    <>
      <div className="h-screen lg:flex  bg-black text-white ">
        <div className="lg:w-1/2 justify-center items-center">
        <NoteCreate data={setData}/>
        </div>
        <div className= " justify-center">
         <h1 className="text-white text-4xl font-bold mt-10 ml-20">
          Recent Added Notes
        </h1>
        {
          Data.length > 0 && <DisplayNote  data={Data}/>
          }
      
        </div>
      </div>
    </>
  );
};

export default Home;

import React from "react";
import AddedNote from "./AddedNote";

const DisplayNote = ({data}) => {
  return (
    <>
      <div>
       
        <div className=" w-[90%] m-8 grid sm:grid-cols-2 lg:grid-cols-3 gap 4 max-h-[75vh] overflow-y-auto pr-9 ">
            {data.map((e)=>{
               return  <AddedNote key={e.id} data={e}/>
            })
       
            }
              
        </div>
      </div>
    </>
  );
};

export default DisplayNote;

import React from "react";

const AddedNote = ({ data }) => {
  console.log(data.description);
  return (
    <>
      <div className='h-48 w-40 rounded-xl m-10  p-7 pt-5 bg-[url("https://i.etsystatic.com/16644002/r/il/1e014c/7343295887/il_1588xN.7343295887_52yc.jpg")]
      bg-cover 
      '>
        <h1 className="text-fuchsia-950 font-bold text-xl capitalize">
          {data.title}
        </h1>
        <p className= "text-emerald-950 text-shadow-cyan-950  capitalize pt-1">{data.description}</p>
      </div>
    </>
  );
};

export default AddedNote;

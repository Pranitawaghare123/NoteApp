import React, { useState } from "react";
import Home from "../Home";

const NoteCreate = ({data}) => {
  // const [obj, setObj] = useState([]);
  const [Title, setTitle] = useState("");
  const [Des, setDis] = useState("");
  const handleNote = (e) => {
    const note = {
      id:Date.now(),
      title: Title,
      description: Des,
    };

    data((prev) => {
      const updated = [...prev, note];
      return updated;
    });
    setDis("");
    setTitle("");
  };

  return (
    <>
      <div className=" min-h-28rem max-w-xl m-[10vh] flex flex-col gap-4 p-8 ">
        <h1 className="text-4xl font-bold mb-4">Add Note</h1>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className=" outline-0 border-2 border-b-white rounded pl-6 pt-2 pb-2"
          value={Title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          placeholder="Write Details here"
          className=" outline-0 border-2 border-b-white rounded pl-6 pt-2 pb-2 h-32"
          value={Des}
          onChange={(e) => {
            setDis(e.target.value);
          }}
        ></textarea>
        <button
          className="bg-white pt-2 pb-2 text-black rounded font-bold  "
          onClick={(e) => {
            handleNote();
          }}
        >
          Add Note
        </button>
      </div>
    </>
  );
};

export default NoteCreate;

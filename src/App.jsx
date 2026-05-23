import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";
function App() {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(response.data);
  };

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData = <h3 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-grey-600">Loading...</h3>;
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          < Card elem={elem}/>
        </div>
      );
    });
  }

  return (
    <div className=" py-5 bg-black h-screen overflow-auto text-white">
      <div className="flex flex-wrap gap-4">{printUserData}</div>

      <div className=" flex justify-center items-center gap-6 p-4">
        <button style={{opacity:index==1 ? 0.5 : 1}} // 1st page hoga to prev button fade hoga
         onClick={()=>{
        if(index>1){
          setIndex(index-1)
          setUserData([])
        }  
        }}
        className="bg-amber-400 text-black px-4 py-2 text-sm font-bold rounded active:scale-95">
          Prev
        </button>
        <h2>Page {index}</h2>
        <button onClick={()=>{
          setIndex(index+1)
          setUserData([])
        }} 
        className="bg-amber-400 text-black px-4 py-2 text-sm font-bold rounded active:scale-95">
          Next
        </button>
      </div>
    </div>
  );
}

export default App;

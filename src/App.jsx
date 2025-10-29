import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [Products, setProducts] = useState([]);

  async function GetData() {
    try {
      const res = await fetch(
        `https://dummyjson.com/products?limit=20&skip=${
          count == 0 ? 0 : count * 20
        }`
      );
      let data = await res.json();

         if (data && data.products.length) {
      setProducts((prev) => [...prev,...data.products]);
    }

    } catch (error) {
      console.log("Error Unable to Fetch the Data :", error);
    }
  }

  useEffect(() => {
    GetData();
    console.log(Products)
  }, [count]);

  return (
    <>
      <div className="Images">
        <h1>Here Is Your Products</h1>

        <div className="Main">
          {Products.map((item, index) => (
            <span key={index}>
              <img src={item.thumbnail} alt={item.title} />
              
            </span>
          ))}
        </div>

        <button
        onClick={()=>setCount(count+1)}>Load More</button>
      </div>
    </>
  );
}

export default App;

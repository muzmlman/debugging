import React, { useEffect, useState } from "react";

export default function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
  console.log("Fetching data...");
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((res) => res.json())
    .then(setData);
},[]); 

  return <div>{data ? <pre>{JSON.stringify(data, null, 2)}</pre> : "Loading..."}</div>;
}
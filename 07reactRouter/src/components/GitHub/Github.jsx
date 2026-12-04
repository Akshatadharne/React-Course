import React from "react";
import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();
  // const [data, setData] = React.useState({});
  //  useEffect(() => {
  //    fetch("https://api.github.com/users/Akshatadharne")
  //     .then((response) => response.json())
  ///    .then((data) => {
  //     console.log(data);
  //     setData(data);
  //   })
  //    .catch((error) => console.error(error));
  //  }, []);

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl py-5">
      Github followers: {data.followers}
      <img src={data.avatar_url} width={300} alt="Avatar" />
    </div>
  );
}

export default Github;

export const githubinfoloader = async () => {
  const response = await fetch("https://api.github.com/users/Akshatadharne");
  return response.json();
};

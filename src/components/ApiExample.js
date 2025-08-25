// import React, { useState, useEffect } from "react";

// const ApiExample = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const response = await fetch("https://api.example.com/posts?userId=1");
//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const result = await response.json();
//         console.log("data", result);
//         setData(result);
//       } catch (error) {
//         console.error("Error fetching or parsing data:", error);
//       }
//     }
//     fetchData();
//   }, []);

//   return (
//     <div>
//       <h1>
//         API Data
//         <ul>
//           {data.map((item) => (
//             <li key={item.id}>{item.title}</li>
//           ))}
//         </ul>
//       </h1>
//     </div>
//   );
// };

// export default ApiExample;

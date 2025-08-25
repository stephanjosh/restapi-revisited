import React, { useEffect, useState } from "react";
import Post from "./components/PostData";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      //with authentication
      try {
        // https://jsonplaceholder.typicode.com/posts
        const response = await fetch(
          " https://jsonplaceholder.typicode.com/posts",
          {
            headers: {
              Authorization: "Bearer YOUR_TOKEN",
            },
          }
        );
        const res = await response.json();
        // console.log("Catch the result", res);
        setPosts(res);
      } catch (error) {
        console.error("Error fetching the data", error);
      }
    };
    const postData = async () => {
      try {
        const res = await fetch(" https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: "value" }),
        });
        const data1 = await res.json();
        console.log("Data1 ", data1);
      } catch (error) {
        console.error("Error", error);
      }
    };

    const updateData = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts/4",
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ updateKey: "updateValue" }),
          }
        );
        const data = await res.json();
        console.log("updated", data);
      } catch (error) {
        console.error("Error", error);
      }
    };
    const deleteData = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts/3",
          {
            method: "DELETE",
          }
        );
        console.log("Deleted", res.ok);
      } catch (error) {
        console.error("Error", error);
      }
    };
    deleteData();
    fetchData();
    postData();
    updateData();
  }, []);

  return (
    <div>
      <h1>Posts</h1>
      <Post />
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

import { useEffect } from "react";

function Post() {
  useEffect(() => {
    const postData = async () => {
      try {
        const res = await fetch(" https://jsonplaceholder.typicode.com/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ key: "value" }),
        });
        const data = await res.json();
        console.log(data);
      } catch (error) {
        console.error("Error", error);
      }
    };
    postData();
  }, []);
  return(
    <div>Check the console mehn</div>
  )
}

export default Post;
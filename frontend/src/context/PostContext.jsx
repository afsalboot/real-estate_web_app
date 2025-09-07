import { createContext, useEffect, useState } from "react";

export const PostContext = createContext();

export const PostContextProvider = ({children}) => {

    const [posts,setPosts] = useState(JSON.parse(localStorage.getItem("postData")) || null);

    console.log("context posts:",posts);

    const updatePosts = (data) => {
    setPosts(data)
    }

    useEffect(()=>{
        if(posts) {
            localStorage.setItem("postsData",JSON.stringify(posts))
        }else{
            localStorage.removeItem("postData")
        }
    },[posts]);

    return (
        <PostContext.Provider value={{posts,updatePosts}}>
            {children}
        </PostContext.Provider>
    );
};


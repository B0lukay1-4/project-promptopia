"use client";
import { useState, useEffect } from "react";
//to know whether we are currently logged in
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
//create a specila profile component that we will be able to resuse later on
import Profile from "@components/Profile";
const ViewUserProfile = () => {
 const params = useParams(); // 🔥 get dynamic route params
  const userId = params.id;
  const userName = params.name;

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      //to get psot from that specific user
      const response = await fetch(`/api/users/${userId}/posts`);
      const data = await response.json();
      setPosts(data);
    };

    //to fetch data if we have the user  we want to fetch them for
    if (userId) {
      fetchPosts();
      console.log("user ID:", userId);
    }
  }, [userId]);

  return (
    // so now with importing profile we will be able to have a self closing tag profile
    <Profile
      //we want to know whose profile we are seeing
      //that is why we are creating this separate component beacuse it can be my profile
      //  and another persons profile
      name={userName || "User"}
      desc={`Welcome to ${userName}'s personalized profile page. Explore ${userName}'s execeptional prompts and be inspired by the power of their imagination `}
      //to see array of our posts
      //we have to fetch the data
      data={posts}
      // to edit our post
    />
  );
};

export default ViewUserProfile;

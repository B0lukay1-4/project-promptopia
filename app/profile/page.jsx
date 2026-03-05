"use client";
import { useState, useEffect } from "react";
//to know whether we are currently logged in
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
//create a specila profile component that we will be able to resuse later on
import Profile from "@components/Profile";
const MyProfile = () => {
  const router = useRouter();
  const { data: session } = useSession();

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      //to get psot from that specific user
      const response = await fetch(`/api/users/${session?.user.id}/posts`);
      const data = await response.json();
      setPosts(data);
    };

    //to fetch data if we have the user  we want to fetch them for
    if (session?.user.id) {
      fetchPosts();
      console.log("Session user ID:", session?.user.id);
    }
  }, [session]);

  // we want to navigate the user to a
  // nice page where they can edit it in a nice way
  const handleEdit = (post) => {
    router.push(`/update-prompt?id=${post._id}`);
  };
  const handleDelete = async (post) => {
    //is the user sure we want to delete the post
    const hasConfirmed = confirm(
      "Are you sure you want to delete this prompt?",
    );

    // if hasConfirmed is true then we want to send a delete request to the backend to delete that specific post
    if (hasConfirmed) {
      try {
        await fetch(`/api/prompt/${post._id.toString()}`, {
          method: "DELETE",
        });
        //after deleting the post we want to update the post in the profile page
        const filteredPosts = posts.filter((p) => p._id !== post._id);
        setPosts(filteredPosts);
      } catch (error) {
        console.log(error);
      }
    }
  };
  return (
    // so now with importing profile we will be able to have a self closing tag profile
    <Profile
      //we want to know whose profile we are seeing
      //that is why we are creating this separate component beacuse it can be my profile
      //  and another persons profile
      name="My"
      desc="Welcome to your personalized profile page"
      //to see array of our posts
      //we have to fetch the data
      data={posts}
      // to edit our post
      handleEdit={handleEdit}
      handleDelete={handleDelete}
    />
  );
};

export default MyProfile;

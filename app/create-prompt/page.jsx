"use client";
import { useState } from "react";
import { useSession } from "next-auth/react"; //this will allow us know which user is logged in
import { useRouter } from "next/navigation"; //this will allow us to redirect the user to another page after creating a prompt
import Form from "@components/Form";
const CreatePrompt = () => {
  const router =useRouter();
  const {data: session} = useSession();
  const [submitting, setSubmitting] = useState(false);
  const [post, setPost] = useState({
    prompt: "",
    tag: "",
  });
  const createPrompt = async (e) => {
    e.preventDefault(); //this prevent the default behavior of the broswer when
    // submitting a form which is to refresh the page
    //In next.js we want the native feel we want the least amount of reloads as possible
    setSubmitting(true); //we can use this as some sort of a loader later on
    //creating a prompt is going to be a post request to the api we want to create
    try {
      const response = await fetch("/api/prompt/new", {
        method: 'POST',
        body: JSON.stringify({
          prompt: post.prompt,
          userId:session?.user.id,
          tag: post.tag,
        }),
      });
      if (response.ok) {
        router.push('/'); //after creating a prompt we want to redirect the user to the home page
      }
    } catch (error) {
        console.log(error);
    } finally{
      setSubmitting(false); 
    }
  };
  return (
    <Form
      type="Create"
      post={post}
      setPost={setPost}
      submitting={submitting}
      handleSubmit={createPrompt}
    />
  );
};
export default CreatePrompt;

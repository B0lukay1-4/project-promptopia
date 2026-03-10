"use client";

export const dynamic = "force-dynamic";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react"; //this will allow us know which user is logged in
import { useRouter,useSearchParams } from "next/navigation"; //this will allow us to redirect the user to another page after creating a prompt
//and the useSearchParams this will give us access to the id of prompt we are working on
import Form from "@components/Form";
const EditPrompt = () => {
  const router =useRouter(); 
  const searchParams = useSearchParams();
  const promptId = searchParams.get('id');
  const [submitting, setSubmitting] = useState(false);
  const [post, setPost] = useState({
    prompt: "",
    tag: "",
  });
  //we want to get the previous data of that prompt so we can edit it
  useEffect(()=>{
    // this is one of the endpoints we created in the api/prompt/id 
const getPromptDetials = async ()=>{
const response = await fetch(`/api/prompt/${promptId}`)
const data = await response.json();
setPost({
    prompt:data.prompt,
    tag:data.tag,
})
}
//we only wan to call this fucntion if promptId exsit
if(promptId) getPromptDetials();
  },[promptId])
  const updatePrompt = async (e) => {
    e.preventDefault(); //this prevent the default behavior of the broswer when
    // submitting a form which is to refresh the page
    //In next.js we want the native feel we want the least amount of reloads as possible
    setSubmitting(true); //we can use this as some sort of a loader later on

    if(!promptId) return alert("Prompt ID not found");
    //creating a prompt is going to be a post request to the api we want to create
    try {
      const response = await fetch(`/api/prompt/${promptId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          prompt: post.prompt,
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
      type="Edit"
      post={post}
      setPost={setPost}
      submitting={submitting}
      handleSubmit={updatePrompt}
    />
  );
};
export default EditPrompt;

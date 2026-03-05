import { connectToDB } from "@utils/database";

//importing our prompt model
import Prompt from '@models/prompt';

export const  POST = async (req, res) => {
  const { userId,prompt, tag } = await req.json();
 
  
  try{
    // we have do the connectToDB everytime beacuse it is a lambda function
    // meaning it is going to die everytime it does it job so every time that it gets called 
    // it needs to connect to the Db do its thig then go in peace
    await connectToDB();

    //to create a prompt
    const newPrompt = new Prompt({
      creator:userId,
      prompt,
       tag
    })
    await newPrompt.save();
    return new Response(JSON.stringify(newPrompt), {status:201})
    // the satuts 201 means created
    }catch(error){
    return new Response("Failed to create a new prompt", {status:500})
        // the satuts 500 means created
  }
}
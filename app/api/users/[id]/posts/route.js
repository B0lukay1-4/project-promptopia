// To fetch post for only a specific creator

import { connectToDB } from "@utils/database";

//importing our prompt model
import Prompt from '@models/prompt';

export const  GET = async (request, {params}) => {
    // the params will be populated when we pass dynaimc variables into the URL such as
    //  the session.user.id in the profile route  
    //if you see this current route users\[id]\posts the id is the dyanmic parameter


    try {
        await connectToDB();
            //it means we are going to have acces to soemthing known as 
            // params.id
            const { id } = await params;
// using it here it is only going to get us the posts from that specific creator
        const prompts = await Prompt.find({
            creator:id,
        }).populate('creator');
        return new Response(JSON.stringify(prompts), { status: 200 });
    } catch (error) {
        return new Response("Failed to fetch prompts", { status: 500 });
    }
}
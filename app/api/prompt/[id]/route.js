// it is going to have three main functions:
// GET(read),
import { connectToDB } from "@utils/database";
//importing our prompt model
import Prompt from "@models/prompt";
export const GET = async (request, { params }) => {
  try {
    await connectToDB();
    const { id } = await params;
    //and instead of prompt we want to get one individual promptnthat we want to fin by id
    const prompt = await Prompt.findById(id).populate("creator");
    //if prompt dont exist then we return a response with a status of 404 which means not found
    if (!prompt) return new Response("Prompt not found", { status: 404 });
    return new Response(JSON.stringify(prompt), { status: 200 });
  } catch (error) {
    return new Response("Failed to fetch prompts", { status: 500 });
  }
};
// PATCH(update just a partially),
export const PATCH = async (request, { params }) => {
  const { prompt, tag } = await request.json();
  try {
    await connectToDB();
    const { id } = await params;
    const exisitingPrompt = await Prompt.findById(id);
    // if exsiting prompt is not found return a new response prompt not found
    if (!exisitingPrompt)
      return new Response("Prompt not found", { status: 404 });
    // once we a sure to update
    exisitingPrompt.prompt = prompt;
    exisitingPrompt.tag = tag;
    // once update we await it then save it
    await exisitingPrompt.save();
    return new Response(JSON.stringify(exisitingPrompt), { status: 200 });
  } catch (error) {
    // if soemthing goes wrong
    return new Response("Failed to update prompt", { status: 500 });
  }
};
//  and DELETE(delete).
export const DELETE = async (request, { params }) => {
  try {
    await connectToDB();
    const { id } = await params;

    console.log("Deleting ID:", id);

    const deleted = await Prompt.findByIdAndDelete(id);

    console.log("Deleted document:", deleted);

    return new Response("Prompt deleted successfully", { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response("Failed to delete prompt", { status: 500 });
  }
};

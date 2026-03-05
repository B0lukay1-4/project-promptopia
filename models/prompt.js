import  { Schema, model, models } from "mongoose";

const PropmtSchema = new Schema({
  //to specifiy the createtor of a specific prompt
  //the creator is going to be a document in the database specifically the user type
  creator: {
    type: Schema.Types.ObjectId,

    //the refrence is going to be a one to many relationship because one user can create many prompts
    ref: "User",
  },
  prompt: {
    type: String,
    required: [true, "Prompt is required"],
  },
  tag: {
    type: String,
    required: [true, "Tag is required"],
  },
});

const Prompt = models.Prompt || model("Prompt", PropmtSchema);

export default Prompt;

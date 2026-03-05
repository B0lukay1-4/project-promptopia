import React, { useState } from "react";
//to display any image
import Image from "next/image";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import  Link from "next/link";
const PromptCard = ({ post, prompt, handleEdit, handleDelete,handleTagClick }) => {

  const { data: session } = useSession();


  const pathname = usePathname();
  const router = useRouter();

  const [copied, setCopied] = useState("");

  const handleCopy = () => {
    setCopied(post.prompt);
    navigator.clipboard.writeText(post.prompt);
    setTimeout(() => setCopied(""), 3000);
  };
  return (
    <div className="prompt_card">
      <div className="flex justify-between items-start gap-5">
        <div className="flex-1 flex justify-start items-center gap-3 cursor-pointer">
          <Image
            src={post.creator.image || "/assets/images/profile.svg"}
            alt="user_image"
            width={40}
            height={40}
            className="rounded-full object-contain"
          />

          <Link href={`/profile/${post.creator._id}/${post.creator.username}`}>
          {/* to show the person that created the prompt */}
          <div className="flex flex-col">
            <h3 className="font-satoshi font-semibold text-gray-900">
              {post.creator.username}
            </h3>
            <p className="font-inter text-sm text-gray-500">
              {post.creator.email}
            </p>
          </div>
          </Link>
        </div>

        {/* copy button */}
        <div className="copy_btn" onClick={handleCopy}>
          {/* this is going to depened on whether the post is ready or copied  we have to create a state*/}
          {/* if is triple equal to the current post if that the case we render the asset tick.svg else assets copy.svg */}
          <Image
            src={
              copied === post.prompt
                ? "/assets/icons/tick.svg"
                : "/assets/icons/copy.svg"
            }
            width={12}
            height={12}
            alt="copy"
          />
        </div>
      </div>
      <p className="my-4 font-satoshi text-sm text-gray-700">{post.prompt}</p>
      <p
        className="font-inter text-sm blue_gradient cursor-pointer"
        // we will give it onlcick so that we'll be ale to click on a
        // specific tag and see related posts
        //it is going to ensure that we do have a tag and if we do we will able to click it
        //and then we will show all the relevant similar tags
        onClick={() => handleTagClick && handleTagClick(post.tag)}
      >
        #{post.tag}
      </p>
      {/* we are checking if the currently logged in  user  is   the  creator of that 
      post and they are on the profile page if that is the case we are going to show them the edit and delete  */}
      {session?.user.id === post.creator._id && pathname === "/profile" && (
        <div className="mt-5 flex-center gap-4 border-t border-gray-100 pt-3" >
          <p
            onClick={handleEdit}
            className="font-inter text-sm green_gradient cursor-pointer edit_btn"
          >
            Edit
          </p>
          <p
            onClick={handleDelete}
            className="font-inter text-sm orange_gradient cursor-pointer edit_btn"
          >
            Delete
          </p>
        </div>
      )}
    </div>
  );
};
export default PromptCard;

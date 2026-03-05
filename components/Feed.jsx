"use client";
import { useState, useEffect } from "react";

import PromptCard from "./PromptCard";
const PromptCardList = ({ data, handleTagClick }) => {
  return (
    <div className="mt-16 prompt_layout">
      {data.map((post) => (
        <PromptCard
          key={post._id}
          post={post}
          handleTagClick={handleTagClick}
        />
      ))}
    </div>
  );
};
const Feed = () => {
  const [searchText, setSearchText] = useState("");
  const [posts, setPosts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  
  const displayedPosts = searchText ? searchResults : posts;
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);

    const regex = new RegExp(value, "i");

    const filteredPosts = posts.filter(
      (post) =>
        regex.test(post.prompt) ||
        regex.test(post.tag) ||
        regex.test(post.creator.username),
    );

    setSearchResults(filteredPosts);
  };

  const handleTagClick = (tagName) => {
  setSearchText(tagName);

  const regex = new RegExp(tagName, "i");

  const filteredPosts = posts.filter((post) =>
    regex.test(post.tag)
  );

  setSearchResults(filteredPosts);
};
  
  //to fetch propmts from our api route to be displayed
  useEffect(() => {
    const fetchPosts = async () => {
      const response = await fetch("/api/prompt");
      const data = await response.json();
      setPosts(data);
    };
    fetchPosts();
  }, []);
  return (
    <section className="feed">
      <form action="" className="relative w-full flex-center">
        <input
          type="text"
          placeholder="Search for a tag or a username"
          value={searchText}
          onChange={handleSearchChange}
          required
          className="search_input peer"
        />
      </form>
      <PromptCardList data={displayedPosts} handleTagClick={handleTagClick} />
    </section>
  );
};

export default Feed;

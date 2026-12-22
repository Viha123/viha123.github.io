import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchPostsIndex } from "../utils/markdownUtils";
import Tags from "./Tags";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTag, setSelectedTag] = useState(null);
  const [filteredPosts, setFilteredPosts] = useState([]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        console.log("Fetching posts index...");
        const postsData = await fetchPostsIndex();
        console.log("Posts loaded:", postsData);
        if (postsData && postsData.length > 0) {
          setPosts(postsData);
        } else {
          console.log("No posts found");
          setPosts([]);
        }
      } catch (error) {
        console.error("Error loading posts:", error);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  // Filter posts based on selected tag
  useEffect(() => {
    if (selectedTag) {
      const filtered = posts.filter(
        (post) => post.tags && post.tags.includes(selectedTag),
      );
      setFilteredPosts(filtered);
    } else {
      setFilteredPosts(posts);
    }
  }, [posts, selectedTag]);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ctp-crust pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ctp-lavender">
            Loading posts...
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ctp-crust pt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-center mb-12 text-ctp-yellow">
          Writing
        </h1>

        <Tags
          posts={posts}
          selectedTag={selectedTag}
          onTagSelect={setSelectedTag}
        />

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-400 mb-4">
              {posts.length === 0
                ? "No blog posts yet"
                : "No posts found for this tag"}
            </h2>
            <p className="text-gray-500">
              {posts.length === 0
                ? "Check back soon for new content!"
                : "Try selecting a different tag or view all posts."}
            </p>
          </div>
        ) : (
          <div className="flex-row">
            {filteredPosts
              .map((post) => (
                <Link key={post.id} to={`/blog/${post.id}`} className="block">
                  <div className="grid grid-cols-7">
                    <p1 className="col-span-1 col-start-3 text-l mb-1 text-ctp-lavender">
                      {post.date}
                    </p1>
                    <p1 className="col-span-3 col-start-4 text-l mb-1 text-ctp-lavender">
                      {post.title}
                    </p1>
                  </div>
                </Link>
              ))
              .reverse()}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;

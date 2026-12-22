import React from "react";

export default function ProjectCard({
  image,
  link,
  title,
  technologies,
  description,
}) {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg m-4 bg-ctp-base">
      <img className="w h object-cover mx-auto" src={image} alt="Project" />
      <div className="px-6 py-4">
        <a
          href={link}
          target="_blank"
          className="text-ctp-yellow font-bold text-xl mb-2"
        >
          {title}
        </a>
        <p className="text-ctp-red text-base italic font-bold">
          {technologies}
        </p>
        <p className="text-ctp-pink text-base">{description}</p>
      </div>
    </div>
  );
}

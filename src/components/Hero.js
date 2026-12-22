import React from "react";
// import '@webtui/css/components/button.css'

// import Typist from 'react-typist';
// import ReactDOM from "react-dom/client";
export default function Hero() {
  return (
    <div
      id="big-container"
      className="text-ctp-text rounded-md w-[50vw] h-[50vh] flex flex-row place-content-center align-middle "
    >
      <div
        id="left-part"
        className="p-[7%] w-[50%] flex flex-col place-content-center justify-center"
      >
        {/* <Typist className="font-mono">&#128075; Hello, I am Viha Shah!</Typist> */}
        <h1
          class="relative w-[max-content] font-mono
before:absolute before:inset-0 before:animate-typewriter
before:bg-ctp-base
after:absolute after:inset-0 after:w-[0.125em] after:animate-caret
after:bg-black"
        >
          &#128075; Hello, I am Viha Shah!
          {/* <button>Say HI!</button> */}
        </h1>

        {/* <h2 className="font-mono">&#128075; Hello, I am Viha Shah!</h2> */}
        {/* <h2 className="font-mono">&#x1F4BB; I am a Software Developer</h2> */}
        {<h2> Welcome to my corner of the internet </h2>}
        {/* <h2 className="font-mono">&#x1F4DA; I am passionate about learning</h2> */}
      </div>
      <div
        id="right-part"
        className="w-[50%] flex flex-row place-content-center items-center"
      >
        <div className="w-[75%] h-[75%] bg-ctp-crust rounded-full">
          <img
            className="w-full h-full object-cover rounded-full overflow-hidden"
            src={require("../images/profile2.jpg")}
          />{" "}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import CircularProgress from './CircularProgress';
const About = () => {
    return (
        <div id="about" className="flex flex-col justify-center items-center pt-24">
            <h1 className="mt-[5vh] text-4xl text-ctp-yellow">About Me!</h1>
            {/* <CircularProgress value={60}/> */}
            <p className='w-[60vw] mt-[2%]'>
                Hello, I'm Viha, welcome to my corner of the Internet.
                I'm interested in <strong className = "text-ctp-yellow"> embedded systems, computer science and solving problems in general </strong>. 
                <br/>
                I finished my bachelors in Computer Science from San Jose State University in 2022, I was involved in the <strong className='text-ctp-yellow'>SJSU Robotics Club</strong>, where I was the Controls Lead. 
                I worked on the controls systems for our robot, and I have written drivers in <strong className='text-ctp-yellow'>C++ </strong>for our sensors and actuators.
                I've learned how to use the Arduino IDE, and I've worked with the LPC4078 microcontroller and the STM32 microcontroller. I have also interfaced with many communication 
                protocols such as <strong className='text-ctp-yellow'>I2C, SPI and UART.</strong> Some of the sensors I worked with are: MPU6050, BME680, and the OPT4048.
                <br/>
                <br/>
                Some of the classes I've taken at SJSU are: <strong className='text-ctp-yellow'>Operating Systems, Computer Networks, Computer Graphics, Data Structures and Algorithms, and Object Oriented Programming.</strong>
                I've also taken an online AI course at Harvard, where I learned about search algorithms, Markov Decision Processes, and reinforcement learning.
                I'm also interested in learning about Compilers and lower level technologies.
                <br/>
                <br/>
                When I'm not coding, I like to play volleyball &#x1F3D0;, run 🏃🏽‍♀️, climb 🧗🏽‍♀️, read &#x1F4DA; and watch Bollywood movies &#x1F3A5;. I also love listening to Music, &#x1F3A7; and recently I've started learning the guitar! It's a total blast to both explore and play guitar music. 	
                <br/>
                <br/>

            </p>
            <div>
                <h2>Current song stuck in my head: </h2>
                <iframe data-testid="embed-iframe" style={{borderRadius: '12px'}} src="https://open.spotify.com/embed/track/5HNCy40Ni5BZJFw1TKzRsC?utm_source=generator&theme=0&si=76c2b066c8bf4d88" width="100%" height="152" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
        </div>
    );
};

export default About;

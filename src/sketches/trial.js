import p5 from "p5";
let pi = 3.14;
let angle = 35;
let speed = 0.005;
const myp5 = (p) => {
  p.setup = () => {
    p.createCanvas(400, 250);
    // slider = p.createSlider(-60, 60, 45, 1);
    // slider.position(10, 10);
    // slider.size(80);
    p.angleMode(p.DEGREES);
    p.frameRate(30);
  };
  p.draw = () => {
    //when mouse button is pressed, circles turn black
    // if (p.mouseIsPressed === true) {
    //   p.fill(0);
    // } else {
    //   p.fill(255);
    // }
    p.background(17,17,27)
    p.stroke(166, 227, 161);
    p.translate(200, p.height);
    let deltaX = speed * p.deltaTime;
    angle += deltaX;

    // Reset  to 0 if it's
    // greater than 100.
    if (angle >= 50) {
      angle = 50;
      speed *= -1;
    }
    if (angle <= 35) {
      angle = 35;
      speed *= -1;
    }
    console.log(angle);
      
    branch(90);
    // p.clear();
    // //white circles drawn at mouse position
    // p.circle(p.mouseX, p.mouseY, 50);
  };

  function branch(len) {
    p.line(0, 0, 0, 0 - len);

    if (len > 8) {
      p.push();
      p.translate(0, -len);
      p.rotate(angle);
      branch(len * 0.67);
      p.pop();
      p.translate(0, -len);
      p.rotate(angle * -1);
      branch(len * 0.67);
    }
  }
};
export default myp5;

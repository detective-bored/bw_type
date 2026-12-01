let bgc = 255;
let tc = 0;
let bw = -1;
let input;
function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
  input = createInput('');
  input.position(20, 20);
  textAlign(CENTER, CENTER);
}

function draw() {
  let msg = input.value();

  background(255);
  push();
  noStroke();
  fill(bgc);
  rect(windowWidth/2, windowHeight/2, windowWidth, windowHeight);
  pop();
  fill(tc)
  textSize(50);
  text(msg, windowWidth/2, windowHeight/2);
}


function keyPressed(){
  if (key !== ' ') {
      bw = bw * -1;
    if(bw == 1){
      bgc = 0;
      tc = 255;
    } else {
      bgc = 255;
      tc = 0;
    }
  }

}
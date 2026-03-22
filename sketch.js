let particles=[];
function mousePressed()
{
  if(mouseIsPressed===true)
    {
   
      for(let i=0;i<200;i++)
        {
      particles.push(new Particle(mouseX,mouseY));
        }
      
    }
}
function setup() {
  createCanvas(400, 400);
  colorMode(HSB);
  mousePressed();
}

function draw() {
  background(0);

  for(let i=0;i<=particles.length-1;i++)
    {
       let gravity=createVector(0,0.1);
      particles[i].applyForce(gravity);
      particles[i].update();
      particles[i].show();
     
    
    }
  for(let i=particles.length-1;i>=0;i--)
    {
      if(particles[i].isDead())
        {
          particles.splice(i,1);
        }
}
}

class Particle
  {
    constructor(x,y)
    {
      this.pos=createVector(x,y);
      this.vel=p5.Vector.random2D();
      this.vel.mult(random(1,4));
      this.acc=createVector();
      this.life=255;
    }
    applyForce(force)
    {
      let f=force.copy();
      this.acc.add(f);
    }
    update()
    {
      this.pos.add(this.vel);
      this.vel.add(this.acc);
      this.acc.set(0);
      this.life-=3;
      
    }
 
    isDead()
    {
      return this.life<0;
    }
    show()
    {
    
      fill(random(255),random(255),random(255),this.life);
      circle(this.pos.x,this.pos.y,4);
    }
    
  }
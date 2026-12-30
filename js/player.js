const Player={steps:[],i:0,speed:700,timer:null,onChange(){},
  load(s){clearInterval(this.timer);this.timer=null;this.steps=s;this.i=0;this.jump(0);},
  jump(k){const old=this.i;this.i=Math.max(0,Math.min(k,this.steps.length-1));this.onChange(this.i===old+1);},
  next(){this.pause();this.jump(this.i+1);},
  prev(){this.pause();this.jump(this.i-1);},
  reset(){this.pause();this.jump(0);},
  pause(){clearInterval(this.timer);this.timer=null;this.onChange(false);},
  toggle(){
    if(this.timer)return this.pause();
    if(this.i>=this.steps.length-1)this.jump(0);
    this.timer=setInterval(()=>{this.jump(this.i+1);if(this.i>=this.steps.length-1)this.pause();},this.speed);
    this.onChange(false);
  }};

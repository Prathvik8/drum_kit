// document.querySelector(".w").addEventListener("click",function(){
//       const tom1= new Audio("sounds/crash.mp3");
//       tom1.play();
//       this.style.color="white"

// }); 
// document.querySelector(".a").addEventListener("click",function(){
//       const tom2= new Audio("sounds/kick-bass.mp3");
//       tom2.play();
//       this.style.color="white"
// }); 
// document.querySelector(".s").addEventListener("click",function(){
//       const tom3= new Audio("sounds/snare.mp3");
//       tom3.play();
//       this.style.color="white"
// }); 
// document.querySelector(".d").addEventListener("click",function(){
//       const tom4= new Audio("sounds/tom-1.mp3");
//       tom4.play();
//       this.style.color="white"
// }); 
// document.querySelector(".j").addEventListener("click",function(){
//       const tom5= new Audio("sounds/tom-2.mp3");
//       tom5.play();
//       this.style.color="white"
// }); 
// document.querySelector(".k").addEventListener("click",function(){
//       const tom6= new Audio("sounds/tom-3.mp3");
//       tom6.play();
//       this.style.color="white"
// }); 
// document.querySelector(".l").addEventListener("click",function(){
//       const tom7= new Audio("sounds/tom-4.mp3");
//       tom7.play();
//       this.style.color="white"
// }); 

var numberofdrums =document.querySelectorAll(".drum").length;
for (var i=0;i<numberofdrums;i++){
      document.querySelectorAll(".drum")[i].addEventListener("click",function(){
           var innerhtml=this.innerHTML;
           MakeSound(innerhtml);
           ButtonAnimation(innerhtml);
           
            
      })
}

addEventListener("keydown",function(event){
     MakeSound(event.key);
     ButtonAnimation(event.key);
})


function MakeSound(key){
switch (key) {
                  case "w":
                        var audio1=new Audio("sounds/crash.mp3");
                        audio1.play();
                        break;
                  case "a":
                        var audio2=new Audio("sounds/kick-bass.mp3");
                        audio2.play();
                        break;
                  case "s":
                        var audio3=new Audio("sounds/snare.mp3");
                        audio3.play();
                          break;
                  case "d":
                        var audio4=new Audio("sounds/snare.mp3");
                        audio4.play();
                          break;
                  case "j":
                        var audio5=new Audio("sounds/snare.mp3");
                        audio5.play();
                          break;
                  case "k":
                        var audio6=new Audio("sounds/snare.mp3");
                        audio6.play();
                          break;
                  case "l":
                        var audio7=new Audio("sounds/snare.mp3");
                        audio7.play();
                          break;
                  default:
                        break;
            }
}

function ButtonAnimation(currentkey){
      var activebutton=document.querySelector("."+currentkey);
      activebutton.classList.add("pressed");
      setTimeout(function(){
            activebutton.classList.remove("pressed");

      },100);

}
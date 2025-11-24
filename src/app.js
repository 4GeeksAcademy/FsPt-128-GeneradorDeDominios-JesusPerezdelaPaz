// import "bootstrap";
// import "./style.css";


// import "./assets/img/rigo-baby.jpg";
// import "./assets/img/4geeks.ico";

// window.onload = function() {
//   //write your code here
//   console.log("Hello Rigo from the console!");
// };

let suj = ['arquitecto', 'albañil', 'doctor', 'ingeniero', 'desarrollador'];
let adj = ['comunista', 'barato', 'deluxe', 'veloz', 'becario'];
let emo = ['triste', 'feliz', 'furioso', 'socorroNoHayAlquileresBaratosEnTenerife', 'mejorQueElQueTeRecomendoTuVecina'];
let dom = ['.com', '.net', '.eu', '.es', '.org'];

for (let a = 0; a < suj.length; a++) {
  // console.log(suj[i]);
  for (let b = 0; b < adj.length; b++){
    // console.log(suj[a]+adj[b]);
    for (let c = 0; c < emo.length; c++){
      // console.log(suj[a]+adj[b]+emo[c]);
      for (let d = 0; d < dom.length; d++){
        console.log(suj[a]+adj[b]+emo[c]+dom[d]);
        
      }
      
    }
    // for (let c = 0; 0 < emo.length; c++){
    //   for (let e = 0; 0 < dom.length; e++){
    //     console.log(suj[a]+adj[b]+emo[c]+dom[e]);
        
    //   }
    // }
    
  }
  
}
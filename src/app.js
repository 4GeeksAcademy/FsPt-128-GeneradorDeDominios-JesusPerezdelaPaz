// import "bootstrap";
// import "./style.css";


// import "./assets/img/rigo-baby.jpg";
// import "./assets/img/4geeks.ico";

// window.onload = function() {
//   //write your code here
//   console.log("Hello Rigo from the console!");
// };

let suj = ['arquitecto', 'albañil', 'doctor', 'ingeniero', 'desarrollador'];
let adj = ['comunista', 'barato', 'deluxe', 'becario'];
let emo = ['triste', 'feliz', 'furioso', 'socorroNoHayAlquileresBaratosEnTenerife'];
let dom = ['.com', '.net', '.eu', '.es'];




for (let a = 0; a < suj.length; a++) {
  
  for (let b = 0; b < adj.length; b++){
    
    for (let c = 0; c < emo.length; c++){
      
      for (let d = 0; d < dom.length; d++){
        console.log(suj[a]+adj[b]+emo[c]+dom[d]);
        
      }
      
    }
   
  }
  
}

// ---------------------------------------------------ESPACIO PARA PRUEBAS---------------------------------------------------

// // console.log((suj[0]));
// let arq = 'tristes';
// // console.log(arq)
// console.log(arq);
// // let to = arq.slice(-3);
// // console.log(to);
// console.log();


// if (arq.slice(-2) === dom[3].includes()){
//   console.log(true);
  
// } else {
//   console.log(false);
// }
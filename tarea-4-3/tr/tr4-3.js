function myFunction() {

   document.getElementById("quali").innerHTML = "";
   let note = document.getElementById("nota").value;

   if (note < 0) {
      document.getElementById("quali").innerHTML = "Nota negativa"
   } else if (note < 5) {
      document.getElementById("quali").innerHTML = "insuficiente"
   } else if (note < 6) {
      document.getElementById("quali").innerHTML = "suficiente"
   }    else if (note < 7) {
      document.getElementById("quali").innerHTML = "bien"
   }     else if (note < 9) {
      document.getElementById("quali").innerHTML = "notable"
   }      else if (note <= 10) {
      document.getElementById("quali").innerHTML = "excelente"
   } else {
      document.getElementById("quali").innerHTML = "Te has pasado"
   } 
}
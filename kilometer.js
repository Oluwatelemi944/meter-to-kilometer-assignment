function convertToMeters() {
  const km = document.getElementById("kmInput").value;
  const meters = km * 1000;
  
  if (km === "" || isNaN(km)) {
    document.getElementById("result").innerText = "Please enter a valid number.";
  } else {
    document.getElementById("result").innerText = `${km} kilometre(s) = ${meters} meter(s)`;
  }
}

//meter to kilometer
function convertToKilometer() {
      const meters = document.getElementById("meterInput").value;
      const kilometers = meters / 1000;
      document.getElementById("result2").textContent = 
        `${meters} meters = ${kilometers} kilometers`;
    }


// function convertToKilometers() {
//   const km = document.getElementById("mtInput").value;
//   const meters = km / 1000;
  
//   if (km === "" || isNaN(km)) {
//     document.getElementById("result").innerText = "Please enter a valid number.";
//   } else {
//     document.getElementById("result").innerText = `${km} kilometre(s) = ${meters} meter(s)`;
//   }
// }
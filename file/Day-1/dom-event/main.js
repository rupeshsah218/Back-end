const colorInput = document.getElementById("colorName");

colorInput.addEventListener("input", (event) => {
    console.log(event.target.value)
  document.body.style.background = event.target.value;
});

const display = document.getElementById("display");
const clicker = document.getElementById("clicker");
const email = document.getElementById("email");
const password = document.getElementById("password");

clicker.addEventListener("click", (e) => {
  e.preventDefault();

  let emailInput = email.value.trim();
  let pwdInput = password.value;


  // Email validation
  if (emailInput === "") {
    display.textContent = "⚠ Please enter your email.";
  } 
  else if (!emailInput.includes("@gmail.com")) {
    display.textContent = "⚠ Please provide a valid Gmail address.";
  } 
  // Password validation
  else if (pwdInput === "") {
    display.textContent = "⚠ Please enter your password.";
  } 
  else if (pwdInput.length < 6) {
    display.textContent = "⚠ Password is too weak (min 6 characters).";
  } 
  else {
    display.textContent = "✅ Login successful!";
  }
});

// clicker.addEventListener("click", (e)=>{
//     e.preventDefault();

//     display.className = "display";
//     if(email.value.trim() ===""){
//         display.textContent= "⚠ Please enter your email.";
//         display.classList.add("error");
//     }else if(password.value ===""){
//         display.textContent= "⚠ Please enter your password.";
//         display.classList.add("error");
//     } else {
//         display.textContent= "Subbmitted successfully ✓";
//         display.classList.add("success");
//     }

// });





// password.addEventListener("input", () => {
//   const val = password.value;
//   let strength = 0;

//    if (val.length >= 6)                              strength += 33;
//    if (/[A-Z]/.test(val) && /[0-9]/.test(val))      strength += 33;
//    if (/[^A-Za-z0-9]/.test(val))                    strength += 34;

//    bar.style.width = strength + "%";

//   if (strength === 0) {
//     bar.style.background = "transparent";
//     strengthLabel.textContent = "";
//   } else if (strength < 40) {
//     bar.style.background = "#e05252";
//     strengthLabel.textContent = "Weak";
//     strengthLabel.style.color = "#e05252";
//   } else if (strength < 75) {
//     bar.style.background = "#e09552";
//     strengthLabel.textContent = "Medium";
//     strengthLabel.style.color = "#e09552";
//   } else {
//     bar.style.background = "#52c97a";
//     strengthLabel.textContent = "Strong";
//     strengthLabel.style.color = "#52c97a";
//   }
// });




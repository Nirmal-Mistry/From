let login = document.getElementById("login");
let registration = document.getElementById("registration");

let fname = [];
let lname = [];
let contact = [];
let email = [];
let pass = [];

login.addEventListener("click", () => {
  let user_email = document.getElementById("email");
  let user_pass = document.getElementById("pass");

  let eindex = email.indexOf(user_email.value);

  if (email[eindex] == user_email.value && pass[eindex] == user_pass.value) {
    alert("Login successfully 😀");
    user_email.value = "";
    user_pass.value = "";
  } else {
    alert("You don't have an account! Please try again 😔");
    user_email.value = "";
    user_pass.value = "";
  }
});

let acc = document.getElementById("acc");
acc.addEventListener("click", () => {
  document.getElementById("container_login").style.display = "none";
  document.getElementById("container_regi").style.display = "block";
});

registration.addEventListener("click", () => {
  let choice = prompt(
    "Enter your choice if you want to continue for Login (yes/no): "
  );

  let ufname = document.getElementById("fname");
  let ulname = document.getElementById("lname");
  let ucontact = document.getElementById("contact");
  let uemail = document.getElementById("uemail");
  let upass = document.getElementById("upass");

  fname.push(ufname.value);
  lname.push(ulname.value);
  contact.push(ucontact.value);
  email.push(uemail.value);
  pass.push(upass.value);

  console.log(fname);
  console.log(lname);
  console.log(contact);
  console.log(email);
  console.log(pass);

  alert("Registration successfully...😀 ");

  ufname.value = "";
  ulname.value = "";
  ucontact.value = "";
  uemail.value = "";
  upass.value = "";

  if (choice == "" || choice == "") {
    document.getElementById("container_regi").style.display = "none";
  }
  if (choice == "yes" || choice == "y") {
    document.getElementById("container_login").style.display = "block";
    document.getElementById("container_regi").style.display = "none";
  }
  if (choice == "no" || choice == "n") {
    document.getElementById("container_regi").style.display = "block";
    document.getElementById("container_login").style.display = "none";
  }
});

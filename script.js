const signupSignin = document.getElementById("signup");
const userName = document.getElementById("user_name");
const signupBtn = document.getElementById("btn1");
const signinBtn = document.getElementById("btn2");
const nameInput = document.getElementById("Name_input");
const emailInput = document.getElementById("email_input");
const passInput = document.getElementById("password_input");


const clickSignInBtn = () =>{
    signupSignin.innerHTML = "Sign in";
    userName.style.display = "none";
    signinBtn.classList.add("btn_signup");
    signupBtn.classList.remove("btn_signup");
}

const clickSignUpBtn = () =>{
    signupSignin.innerHTML= "Sign up";
    userName.style.display = "block";
    userName.style.display = "flex";
    signupBtn.classList.add("btn_signup");
    signinBtn.classList.remove("btn_signup")
}

signinBtn.addEventListener("click",function(){
   
    clickSignInBtn();
});

signupBtn.addEventListener("click",function(){
    const name = nameInput.value;
    const email = emailInput.value;
    const password = passInput.value;

    if(name === "" || email === "" || password === ""){
        alert("Please fill in all fields.");
        return 
    }else{
        console.log("user login successful.");
    }
    clickSignUpBtn();
});



















// document.addEventListener("DOMContentLoaded", function () {
//     const signupButton = document.getElementById("btn1");
//     const signinButton = document.getElementById("btn2");
//     const nameInput = document.getElementById("Name_input");
//     const emailInput = document.getElementById("email_input");
//     const passwordInput = document.getElementById("password_input");

//     signupButton.addEventListener("click", function () {
//         const name = nameInput.value.trim();
//         const email = emailInput.value.trim();
//         const password = passwordInput.value.trim();

//         if (name === "" || email === "" || password === "") {
//             alert("Please fill in all fields.");
//             return;
//         }

//         alert("Sign up successful!\nName: " + name + "\nEmail: " + email);
//         nameInput.value = "";
//         emailInput.value = "";
//         passwordInput.value = "";
//     });

//     signinButton.addEventListener("click", function () {
//         alert("Redirecting to Sign In page...");
//         // এখানে রিডাইরেকশনের জন্য window.location ব্যবহার করা যেতে পারে
//     });
// });


window.addEventListener("scroll", () => {

    const navbar = document.getElementById("navbar");

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }

});

document.querySelector(".hero button").addEventListener("click", () => {

    document.querySelector("#menu").scrollIntoView({
        behavior:"smooth"
    });

});

document.getElementById("sendBtn").addEventListener("click", () => {

    const name = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const message = document.querySelector("textarea").value;

    if(name === "" || email === "" || message === ""){

        alert("Please fill all fields!");

    }else{

        document.querySelector(".contact-box").innerHTML =
        "<h2>✅ Message Sent Successfully!</h2>";

    }

});
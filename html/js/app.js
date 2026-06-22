// Hamburger

const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

// Dark Mode

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
);

});

if(localStorage.getItem("theme")==="true"){
document.body.classList.add("dark");
}

// Form Validation

document
.getElementById("contactForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let message =
document.getElementById("message").value;

if(name===""||email===""||message===""){
alert("All fields required");
return;
}

const pattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!pattern.test(email)){
alert("Invalid Email");
return;
}

alert("Form Submitted Successfully");

});

// Counter

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=
+counter.getAttribute("data-target");

const count=
+counter.innerText;

const increment=
target/100;

if(count<target){

counter.innerText=
Math.ceil(count+increment);

setTimeout(updateCounter,20);

}
else{
counter.innerText=target;
}

};

updateCounter();

});

// Scroll Top

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>200){
topBtn.style.display="block";
}
else{
topBtn.style.display="none";
}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

// API

fetch('https://jsonplaceholder.typicode.com/posts')
.then(res=>res.json())
.then(data=>{

document.getElementById("loader").style.display="none";

const container=
document.getElementById("blogContainer");

data.slice(0,6).forEach(post=>{

container.innerHTML+=`
<div class="card">
<h3>${post.title}</h3>
<p>${post.body}</p>
</div>
`;

});

})
.catch(()=>{

document.getElementById("loader").innerHTML=
"Failed to load data";

});
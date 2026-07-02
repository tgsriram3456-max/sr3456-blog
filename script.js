window.addEventListener("load", function () {

    setTimeout(function () {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
            document.getElementById("main").style.display = "block";
            document.body.style.overflow = "auto";
        }, 500);

        new Typed("#typing", {
            strings: [
                "I AM A GAMER",
                "MINECRAFT CREATOR",
                "VIDEO EDITOR",
                "FUTURE CONTENT CREATOR"
            ],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1500,
            loop: true
        });

    }, 2500);

});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX+"px";
    glow.style.top = e.clientY+"px";

});
const particles = document.getElementById("particles");

for(let i=0;i<35;i++){

    const p = document.createElement("div");

    p.classList.add("particle");

    p.style.left = Math.random()*100+"%";

    p.style.animationDuration =
    (6+Math.random()*8)+"s";

    p.style.animationDelay =
    Math.random()*5+"s";

    particles.appendChild(p);

}
const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section").forEach((section)=>{
    section.classList.add("hidden");
    observer.observe(section);
});
window.addEventListener("scroll",()=>{

    const winScroll =
    document.documentElement.scrollTop;

    const height =
    document.documentElement.scrollHeight-
    document.documentElement.clientHeight;

    const scrolled =
    (winScroll/height)*100;

    document.getElementById("progress-bar").style.width =
    scrolled+"%";

});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){
        topBtn.style.display="block";
    }else{
        topBtn.style.display="none";
    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
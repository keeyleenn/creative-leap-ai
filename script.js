// FAQ Accordion
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((item) => {
    item.addEventListener("click", () => {

        const answer = item.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
            item.querySelector("span").textContent = "+";
        }else{

            document.querySelectorAll(".faq-answer").forEach((a)=>{
                a.style.display="none";
            });

            document.querySelectorAll(".faq-question span").forEach((s)=>{
                s.textContent="+";
            });

            answer.style.display="block";
            item.querySelector("span").textContent="-";
        }

    });
});

// Navbar Shadow
window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

if(window.scrollY>40){
header.style.boxShadow="0 10px 30px rgba(0,0,0,.25)";
}else{
header.style.boxShadow="none";
}

});
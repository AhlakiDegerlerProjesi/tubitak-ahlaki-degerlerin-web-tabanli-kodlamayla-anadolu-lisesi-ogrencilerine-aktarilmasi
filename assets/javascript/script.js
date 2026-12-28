const main=document.getElementById('return-main-menu');
const honesty=document.getElementById('honesty');
const justice=document.getElementById('justice');
const responsibility=document.getElementById('responsibility');
const helpfulness=document.getElementById('helpfulness');
const respect=document.getElementById('respect');


const main_element=document.getElementById('main-page');
const honesty_element=document.getElementById('honesty-page');
const justice_element=document.getElementById('justice-page');
const responsibility_element=document.getElementById('responsibility-page');
const helpfulness_element=document.getElementById('helpfulness-page');
const respect_element=document.getElementById('respect-page');



main.addEventListener('click',function(){
    main_element.style.display="block";
    honesty_element.style.display="none";
    justice_element.style.display="none";
    responsibility_element.style.display="none";
    helpfulness_element.style.display="none";
    respect_element.style.display="none";

})
honesty.addEventListener('click',function(){
    main_element.style.display="none";
    honesty_element.style.display="block";
    justice_element.style.display="none";
    responsibility_element.style.display="none";
    helpfulness_element.style.display="none";
    respect_element.style.display="none";

})
justice.addEventListener('click',function(){
    main_element.style.display="none";
    honesty_element.style.display="none";
    justice_element.style.display="block";
    responsibility_element.style.display="none";
    helpfulness_element.style.display="none";
    respect_element.style.display="none";

})
responsibility.addEventListener('click',function(){
    main_element.style.display="none";
    honesty_element.style.display="none";
    justice_element.style.display="none";
    responsibility_element.style.display="block";
    helpfulness_element.style.display="none";
    respect_element.style.display="none";

})
helpfulness.addEventListener('click',function(){
    main_element.style.display="none";
    honesty_element.style.display="none";
    justice_element.style.display="none";
    responsibility_element.style.display="none";
    helpfulness_element.style.display="block";
    respect_element.style.display="none";

})
respect.addEventListener('click',function(){
    main_element.style.display="none";
    honesty_element.style.display="none";
    justice_element.style.display="none";
    responsibility_element.style.display="none";
    helpfulness_element.style.display="none";
    respect_element.style.display="block";
})




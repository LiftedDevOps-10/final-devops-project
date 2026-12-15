document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());
const menu=document.querySelector('.menu');const nav=document.querySelector('nav');if(menu&&nav){menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',nav.classList.contains('open'));});}
const theme=document.querySelector('.theme');if(theme){if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.add('light-theme');theme.addEventListener('click',()=>{document.body.classList.toggle('light-theme');localStorage.setItem('portfolio-theme',document.body.classList.contains('light-theme')?'light':'dark');});}
const form=document.getElementById('contactForm');if(form){form.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('name').value.trim();const email=document.getElementById('email').value.trim();const message=document.getElementById('message').value.trim();const subject=encodeURIComponent('Portfolio enquiry from '+name);const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+message);document.getElementById('formStatus').textContent='Opening your email application…';window.location.href='mailto:liftedbymercy24@gmail.com?subject='+subject+'&body='+body;});}

// Recruiter-focused rotating role headline
const typedRole=document.getElementById('typed-role');
if(typedRole){
  const roles=['Cloud & DevOps','AWS Infrastructure','CI/CD Automation','Linux & Containers'];
  let roleIndex=0, charIndex=0, deleting=false;
  const typeNext=()=>{
    const current=roles[roleIndex];
    typedRole.textContent=current.slice(0,charIndex);
    if(!deleting && charIndex<current.length){charIndex++;setTimeout(typeNext,75);return;}
    if(!deleting){deleting=true;setTimeout(typeNext,1250);return;}
    if(charIndex>0){charIndex--;setTimeout(typeNext,38);return;}
    deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeNext,250);
  };
  typeNext();
}

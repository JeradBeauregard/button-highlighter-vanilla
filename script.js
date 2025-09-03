window.onload = ()=>{

//views data

 const views = {
    about: `
      <h2>About Me</h2>
      <p>Hi, I'm Jerad — artist/dev hybrid, Toronto-based.</p>
    `,
    next: `
      <h2>What's Next?</h2>
      <ul>
        <li>Finish React course</li>
        <li>Ship Jim Lite</li>
        <li>Polish portfolio</li>
      </ul>
    `,
    contact: `
      <h2>Contact</h2>
      <p>Email: <a href="mailto:jerad@example.com">jerad@example.com</a></p>
    `,
    default: `<p>Coming soon…</p>`
  };

// event handler 

const firstActiveBtn = document.querySelector('.active');
setView(firstActiveBtn.dataset.tab);


function clickHandler(event){

    toggleButton(event.target);
    setView(event.target.dataset.tab);

    
}

//get view function

function setView(key){

    const viewData = views[key] || views.default;
    const contentContainer = document.getElementById('content-container');
    contentContainer.innerHTML = viewData;

}

// set highlighted button

function toggleButton(btn){

    const activeBtn = document.querySelector('.active');
    activeBtn.classList.remove('active');

    btn.classList.add('active');

}

// add event listener to each button

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', clickHandler);
});





}
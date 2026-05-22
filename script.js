const intro = document.getElementById("intro");
const langButtons = document.querySelectorAll(".lang-btn");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = musicBtn ? musicBtn.querySelector("span") : null;

const nameInput = document.getElementById("nameInput");
const guestInput = document.getElementById("guestInput");
const statusSelect = document.getElementById("statusSelect");

const successMsg = document.getElementById("successMsg");
const rsvpForm = document.getElementById("rsvpForm");

let currentLang = "ka";
let isPlaying = false;

/* LANGUAGE */

function applyLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-ka][data-en]").forEach((el)=>{
    el.textContent = el.dataset[lang];
  });

  if(nameInput){
    nameInput.placeholder = lang === "ka" ? "სახელი და გვარი" : "Full name";
  }

  if(guestInput){
    guestInput.placeholder = lang === "ka" ? "სტუმრების რაოდენობა" : "Number of guests";
  }

  if(statusSelect){
    statusSelect.querySelectorAll("option").forEach((option)=>{
      if(option.dataset[lang]){
        option.textContent = option.dataset[lang];
      }
    });
  }

  langButtons.forEach((btn)=>{
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

applyLanguage(currentLang);

/* INTRO */

langButtons.forEach((btn)=>{
  btn.addEventListener("click", ()=>{
    const lang = btn.dataset.lang || "ka";

    applyLanguage(lang);

    if(intro){
      intro.classList.add("hide");
    }

    document.body.classList.add("opened");

    startMusic();

    setTimeout(()=>{
      window.scrollTo({
        top:0,
        behavior:"smooth"
      });
    },300);
  });
});

/* MUSIC */

async function startMusic(){
  if(!bgMusic || !musicBtn) return;

  try{
    await bgMusic.play();

    isPlaying = true;

    if(musicIcon){
      musicIcon.textContent = "Ⅱ";
    }

    musicBtn.setAttribute("aria-label", "Pause music");
  }catch(error){
    console.log("Music autoplay blocked:", error);
  }
}

if(musicBtn){
  musicBtn.addEventListener("click", async ()=>{
    if(!bgMusic) return;

    if(!isPlaying){
      await startMusic();
    }else{
      bgMusic.pause();

      isPlaying = false;

      if(musicIcon){
        musicIcon.textContent = "♫";
      }

      musicBtn.setAttribute("aria-label", "Play music");
    }
  });
}

/* RSVP */

if(rsvpForm){
  rsvpForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    if(successMsg){
      successMsg.classList.add("show");
    }

    rsvpForm.reset();

    setTimeout(()=>{
      if(successMsg){
        successMsg.classList.remove("show");
      }
    },4500);
  });
}

/* SCROLL REVEAL */

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
},{
  threshold:0.16
});

revealItems.forEach((item)=>{
  revealObserver.observe(item);
});

/* MOBILE VH FIX */

function setRealVh(){
  document.documentElement.style.setProperty(
    "--vh",
    `${window.innerHeight * 0.01}px`
  );
}

setRealVh();
window.addEventListener("resize", setRealVh);
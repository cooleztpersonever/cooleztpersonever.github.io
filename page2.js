const home = document.querySelector(".home");
const sky = document.querySelector(".sky");

const enterbtn = document.querySelector(".enter-button");
const mtext = document.getElementById("mtext2");
const res2 = document.getElementById("res2");
const bum = document.querySelector(".ecabum");
const angry = document.querySelector(".angry");
const buttons2 = document.querySelector(".buttons2");

const react = document.querySelector(".react");
const laf = document.querySelector(".laf");
const heart = document.querySelector(".heart");
const sus = document.querySelector(".sus");

const jar = document.querySelector(".jar");
const robber = document.querySelector(".robber");
const star = document.querySelector(".star");

const guide = document.querySelector(".guide");
const gtxt = document.getElementById("gtxt");
const guidetxt = document.getElementById("guidetxt");

const msg = document.querySelector(".msg");
const mm = document.getElementById("mm");
const mh1 = document.getElementById("mh1");
const mh5 = document.getElementById("mh5");
const mp = document.getElementById("mp");
const back = document.getElementById("back");
const returns = document.querySelector(".return");

//audio
const wow = new Audio();
wow.src = "audio/wow.mp3";
const what = new Audio();
what.src = "audio/what.mp3";
const heh = new Audio();
heh.src = "audio/heh.mp3";
const playlist = new Audio();
playlist.src = "audio/playlist.mp3";

//stars
const star1 = document.querySelector(".star1");
const star2 = document.querySelector(".star2");
const star3 = document.querySelector(".star3");
const star4 = document.querySelector(".star4");
const star5 = document.querySelector(".star5");
const star6 = document.querySelector(".star6");
const star7 = document.querySelector(".star7");
const star8 = document.querySelector(".star8");


enterbtn.addEventListener("click", () => {
    enterbtn.style.display = "none";
    mtext.innerText = "But first, I need to ask you a question ;v";
    res2.style.display = "block";
})

if (res2) {
    res2.addEventListener("click", () => {
        mtext.innerText = "What happens to my mind when I see you? :3"

        res2.style.display = "none";
        buttons2.style.display = "block";
    })
}



if (bum) {
    bum.addEventListener("click", () => {
        buttons2.style.display = "none";
        mtext.innerText = "That's right! (>.<) Because your beauty is soooooo  mind-blowing!"
        gtxt.style.display = "block";
        gtxt.innerText = "Select your reaction:"
        react.style.display = "block";
    })
}

//emojis 
if (react) {
    laf.addEventListener("click", () => {
        wow.play();
        setTimeout(removeEmoji, 1000);
    })

    sus.addEventListener("click", () => {
        what.play();
        setTimeout(removeEmoji, 1000);
    })

    heart.addEventListener("click", () => {
        heh.play();
        setTimeout(removeEmoji, 1000);
    })
}


function removeEmoji() {
    react.style.display = "none";
    gtxt.style.display = "none";
    mtext.innerText = "Enough of that! I got something for you ;D";
    setTimeout(() => {
        mtext.innerText = "Let me just..."
        setTimeout(() => {
            playlist.play();
            setTimeout(() => {
                mtext.innerText = "I hope this song is okay :)";
                setTimeout(talkAgain1, 3000);
            }, 6000)
        })
    }, 2000);
}

function talkAgain1() {
    mtext.innerText = "I'm sorry, I couldn't get you anything this Valentine's :("
    setTimeout(() => {
        mtext.innerText = "I'm not Gru, but I stole not just the moon, but the whole universe for you! (In progress)"
        robber.style.display = "block";
        setTimeout(jarText, 6000);
    }, 5000)
}

function jarText (){
    mtext.innerText = "All kept in this jar :) Click on it!"
    robber.style.display = "none";
    jar.style.display = "block";
}

//jar 
jar.addEventListener("click", () => {
    home.style.display = "none";
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "hsl(0, 0%, 11%)";
    sky.style.display = "flow-root";
    guide.style.display = "block";
})


//angry
if (angry) {
    angry.addEventListener("click", () => {
        buttons2.style.display = "none";
        alert("ENGKKKKKKKKKKKKKKKK!")
        alert("ECABOOOOOOM! YOU'RE OUT! XD")
        window.location.href = "index.html";
    })
}

//stars
if (sky) {
    star1.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Mercury";
        mh5.innerText = "- Planet nearest to the Sun and the smallest planet in our solar system.";
        mp.innerText = "I know there are times it may feel like your importance is very small, but rest assured you'll always be the closest to me. And I wouldn't want it any other way.";
    } )
}
    star2.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Venus";
        mh5.innerText = "- Third brightest natural object in the night sky after the Moon and The Sun.";
        mp.innerText = "If you were Venus, I wouldn't miss a single night to gaze at the sky just for the possibility of getting a glimpse of you.";
    } )
    star3.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Earth";
        mh5.innerText = "- Only planet we have found that contains life.";
        mp.innerText = "I'm so glad that out of every time and place I could've been born in, I'm lucky enough to be existing close to you. Like I've always said, it's such a privilege to know you."
    } )
    star4.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Mars";
        mh5.innerText = "- Has a bright orange glare that can make people think it's hot. But in reality, its freezing cold.";
        mp.innerText = "People may find you mean because of your outer persona, but you are truly the sweetest girl I know.";
    } )
    star5.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Jupiter";
        mh5.innerText = "- Planet with rings, but they're too faint to see very well.";
        mp.innerText = "You care even in the smallest ways that people might often miss. But I do, I notice how much you care.";
    } )
    star6.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Saturn";
        mh5.innerText = "- Widely considered to have the most beautiful, spectacular, and complex ring system in our solar system.";
        mp.innerText = "Your complexities make you even more beautiful.";
    } )
    star7.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Uranus";
        mh5.innerText = "- The person who discovered Uranus (Herschel) initially thought it was a star or a comet.";
        mp.innerText = "I've always found your appearance beautiful, but you are so much more than that. One can find beauty in every depth of your soul.";
    } )
    star8.addEventListener("click", () => {
        sky.style.display = "none";
        guide.style.display = "none";
        msg.style.display = "block";
        returns.style.display = "flex";
        mh1.innerText = "Neptune";
        mh5.innerText = "- Most distant planet and is the only planet invisible to the naked eye.";
        mp.innerText = "I love you even when you don't want to talk to anyone and want some time alone. I love you all the time.";
    } )
    back.addEventListener("click", () => {
        sky.style.display = "flow-root";
        msg.style.display = "none";
        guide.style.display = "block";
        returns.style.display = "none";
  } )
/* ========================================
   ELEMENTS
======================================== */

const giftPage =
    document.getElementById("giftPage");

const luckyPage =
    document.getElementById("luckyPage");

const letterPage1 =
    document.getElementById("letterPage1");

const letterPage2 =
    document.getElementById("letterPage2");

const picturePage =
    document.getElementById("picturePage");

const endingPage =
    document.getElementById("endingPage");


const openGift =
    document.getElementById("openGift");

const giftButton =
    document.getElementById("giftButton");


const nextPage =
    document.getElementById("nextPage");

const toPicture =
    document.getElementById("toPicture");

const toEnding =
    document.getElementById("toEnding");


const music =
    document.getElementById("backgroundMusic");

const musicButton =
    document.getElementById("musicButton");


const cloverContainer =
    document.getElementById("cloverContainer");

const sparkleContainer =
    document.getElementById("sparkleContainer");


/* ========================================
   LUCKY METER ELEMENTS
======================================== */

const meterFill =
    document.getElementById("meterFill");

const meterPercent =
    document.getElementById("meterPercent");

const meterText =
    document.getElementById("meterText");

const luckyFinal =
    document.getElementById("luckyFinal");

const meterClovers =
    document.querySelectorAll(
        ".meter-clovers span"
    );


/* ========================================
   PAGE TRANSITION
======================================== */

function changePage(
    currentPage,
    nextPageElement
) {

    currentPage.classList.remove("active");


    setTimeout(() => {

        nextPageElement.classList.add("active");

    }, 350);

}


/* ========================================
   START MUSIC
======================================== */

function startMusic() {

    music.volume = 0.45;


    const playPromise =
        music.play();


    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                musicButton.classList.add(
                    "playing"
                );

            })
            .catch(() => {

                console.log(
                    "Browser prevented music playback."
                );

            });

    }

}


/* ========================================
   MUSIC BUTTON
======================================== */

musicButton.addEventListener(
    "click",
    () => {

        if (music.paused) {

            music.play();

            musicButton.classList.add(
                "playing"
            );

        } else {

            music.pause();

            musicButton.classList.remove(
                "playing"
            );

        }

    }
);


/* ========================================
   OPEN GIFT
======================================== */

let giftOpened = false;


function openTheGift() {

    if (giftOpened) {
        return;
    }


    giftOpened = true;


    giftButton.classList.add(
        "opening"
    );


    createSparkles(
        window.innerWidth / 2,
        window.innerHeight / 2
    );


    /* Start music after user interaction */

    startMusic();


    /* Go to Lucky Meter */

    setTimeout(() => {

        changePage(
            giftPage,
            luckyPage
        );


        /* Start Lucky Meter */

        setTimeout(() => {

            startLuckyMeter();

        }, 700);

    }, 1000);

}


openGift.addEventListener(
    "click",
    openTheGift
);


giftButton.addEventListener(
    "click",
    openTheGift
);


/* ========================================
   LUCKY METER
======================================== */

let luckyMeterStarted = false;


function startLuckyMeter() {

    if (luckyMeterStarted) {
        return;
    }


    luckyMeterStarted = true;


    let progress = 0;


    const meterMessages = [

        {
            percent: 0,
            text: "Just a little lucky..."
        },

        {
            percent: 25,
            text: "Getting luckier..."
        },

        {
            percent: 50,
            text: "Pretty lucky..."
        },

        {
            percent: 75,
            text: "Very, very lucky..."
        },

        {
            percent: 100,
            text: "The luckiest..."
        }

    ];


    const meterInterval =
        setInterval(() => {


            progress++;


            meterFill.style.width =
                progress + "%";


            meterPercent.textContent =
                progress + "%";


            /* Update messages */

            for (
                let i = meterMessages.length - 1;
                i >= 0;
                i--
            ) {

                if (
                    progress >=
                    meterMessages[i].percent
                ) {

                    meterText.textContent =
                        meterMessages[i].text;

                    break;

                }

            }


            /* Activate clovers */

            const activeCount =
                Math.ceil(
                    progress / 20
                );


            meterClovers.forEach(
                (clover, index) => {

                    if (
                        index <
                        activeCount
                    ) {

                        clover.classList.add(
                            "active"
                        );

                    }

                }
            );


            /* Small sparkle during meter */

            if (
                progress % 10 === 0
            ) {

                createSparkles(
                    window.innerWidth / 2,
                    window.innerHeight / 2
                );

            }


            /* Finish */

            if (
                progress >= 100
            ) {

                clearInterval(
                    meterInterval
                );


                setTimeout(() => {

                    luckyFinal.classList.add(
                        "show"
                    );


                    createSparkles(
                        window.innerWidth / 2,
                        window.innerHeight / 2
                    );


                }, 500);


                /* Go to letter */

                setTimeout(() => {

                    changePage(
                        luckyPage,
                        letterPage1
                    );

                }, 4000);

            }


        }, 35);

}


/* ========================================
   LETTER PAGE 1 → PAGE 2
======================================== */

nextPage.addEventListener(
    "click",
    () => {

        createSparkles(
            window.innerWidth / 2,
            window.innerHeight / 2
        );


        changePage(
            letterPage1,
            letterPage2
        );

    }
);


/* ========================================
   LETTER PAGE 2 → PICTURE
======================================== */

toPicture.addEventListener(
    "click",
    () => {

        createSparkles(
            window.innerWidth / 2,
            window.innerHeight / 2
        );


        changePage(
            letterPage2,
            picturePage
        );

    }
);


/* ========================================
   PICTURE → ENDING
======================================== */

toEnding.addEventListener(
    "click",
    () => {

        createSparkles(
            window.innerWidth / 2,
            window.innerHeight / 2
        );


        changePage(
            picturePage,
            endingPage
        );

    }
);


/* ========================================
   FLOATING CLOVERS
======================================== */

function createClovers() {


    const cloverSymbols = [
        "🍀",
        "☘",
        "✦",
        "✧"
    ];


    const amount = 18;


    for (
        let i = 0;
        i < amount;
        i++
    ) {


        const clover =
            document.createElement("div");


        clover.classList.add(
            "floating-clover"
        );


        clover.innerText =
            cloverSymbols[
                Math.floor(
                    Math.random() *
                    cloverSymbols.length
                )
            ];


        clover.style.left =
            Math.random() * 100 + "%";


        clover.style.fontSize =
            (
                Math.random() * 16 +
                10
            ) + "px";


        clover.style.animationDuration =
            (
                Math.random() * 12 +
                10
            ) + "s";


        clover.style.animationDelay =
            Math.random() * 10 + "s";


        cloverContainer.appendChild(
            clover
        );

    }

}


/* ========================================
   SPARKLES
======================================== */

function createSparkles(x, y) {


    const symbols = [
        "✦",
        "✧",
        "♡",
        "🍀"
    ];


    for (
        let i = 0;
        i < 20;
        i++
    ) {


        const sparkle =
            document.createElement("div");


        sparkle.classList.add(
            "sparkle"
        );


        sparkle.innerText =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        sparkle.style.left =
            x + "px";


        sparkle.style.top =
            y + "px";


        sparkle.style.setProperty(
            "--x",
            (
                Math.random() * 300 -
                150
            ) + "px"
        );


        sparkle.style.setProperty(
            "--y",
            (
                Math.random() * 300 -
                150
            ) + "px"
        );


        sparkleContainer.appendChild(
            sparkle
        );


        setTimeout(() => {

            sparkle.remove();

        }, 1000);

    }

}


/* ========================================
   INITIALIZE
======================================== */

createClovers();
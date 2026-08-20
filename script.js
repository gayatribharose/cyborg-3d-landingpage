/* =================================
   PARTICLE NETWORK
================================= */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();


class Particle {

    constructor() {

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.radius = Math.random() * 2 + 0.5;

        this.dx = (Math.random() - 0.5) * 0.7;
        this.dy = (Math.random() - 0.5) * 0.7;
    }


    update() {

        this.x += this.dx;
        this.y += this.dy;


        if (this.x < 0 || this.x > canvas.width) {
            this.dx *= -1;
        }

        if (this.y < 0 || this.y > canvas.height) {
            this.dy *= -1;
        }
    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#00e5ff";

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00e5ff";

        ctx.fill();

        ctx.shadowBlur = 0;
    }
}


/* Create particles */

const particleCount =
    window.innerWidth < 700 ? 70 : 130;

for (let i = 0; i < particleCount; i++) {

    particles.push(new Particle());

}


/* Connect nearby particles */

function connectParticles() {

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const dx =
                particles[i].x -
                particles[j].x;

            const dy =
                particles[i].y -
                particles[j].y;

            const distance =
                Math.sqrt(dx * dx + dy * dy);


            if (distance < 120) {

                const opacity =
                    1 - distance / 120;

                ctx.beginPath();

                ctx.moveTo(
                    particles[i].x,
                    particles[i].y
                );

                ctx.lineTo(
                    particles[j].x,
                    particles[j].y
                );

                ctx.strokeStyle =
                    `rgba(0,229,255,${opacity * 0.18})`;

                ctx.lineWidth = 1;

                ctx.stroke();
            }
        }
    }
}


/* Animation */

function animate() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach((particle) => {

        particle.update();
        particle.draw();

    });


    connectParticles();


    requestAnimationFrame(animate);
}

animate();


/* =================================
   RESIZE
================================= */

window.addEventListener("resize", () => {

    resizeCanvas();

});


/* =================================
   3D ROBOT MOUSE EFFECT
================================= */

const robot = document.getElementById("robot");

const robotContainer =
    document.querySelector(".robot-container");


robotContainer.addEventListener(
    "mousemove",
    (event) => {

        const rect =
            robotContainer.getBoundingClientRect();


        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;


        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;


        const rotateY =
            (x - centerX) / 20;

        const rotateX =
            (centerY - y) / 20;


        robot.style.transform =
            `rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;
    }
);


robotContainer.addEventListener(
    "mouseleave",
    () => {

        robot.style.transform =
            "rotateX(0deg) rotateY(0deg)";

    }
);


/* =================================
   3D CARD TILT
================================= */

const cards =
    document.querySelectorAll(".card");


cards.forEach((card) => {

    card.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;


            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;


            const rotateX =
                (centerY - y) / 12;

            const rotateY =
                (x - centerX) / 12;


            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateZ(10px)`;
        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        }
    );

});


/* =================================
   EXPLORE BUTTON
================================= */

const exploreBtn =
    document.getElementById("exploreBtn");


exploreBtn.addEventListener(
    "click",
    () => {

        document
            .getElementById("features")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =================================
   MOBILE MENU
================================= */

const menuBtn =
    document.querySelector(".menu-btn");

const nav =
    document.querySelector("nav");


menuBtn.addEventListener(
    "click",
    () => {

        if (nav.style.display === "flex") {

            nav.style.display = "none";

        } else {

            nav.style.display = "flex";

            nav.style.position = "absolute";
            nav.style.top = "70px";
            nav.style.left = "0";
            nav.style.right = "0";

            nav.style.flexDirection = "column";
            nav.style.alignItems = "center";

            nav.style.padding = "25px";

            nav.style.background =
                "rgba(2,5,13,0.95)";

            nav.style.backdropFilter =
                "blur(20px)";

        }

    }
);


/* =================================
   PARALLAX EFFECT
================================= */

document.addEventListener(
    "mousemove",
    (event) => {

        const x =
            (event.clientX / window.innerWidth - 0.5);

        const y =
            (event.clientY / window.innerHeight - 0.5);


        document.querySelector(".grid-background")
            .style.transform =
                `perspective(500px)
                 rotateX(65deg)
                 translate(${x * 20}px, ${y * 10}px)`;
    }
);
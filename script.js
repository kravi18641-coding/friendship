document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('mainCard');
    const acceptBtn = document.getElementById('acceptBtn');
    const cardContent = document.getElementById('cardContent');
    let isFlipped = false;

    // Toggle flip on click, but ignore clicks on the button
    card.addEventListener('click', (e) => {
        if (e.target !== acceptBtn) {
            card.classList.toggle('flipped');
            isFlipped = !isFlipped;
        }
    });

    acceptBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card from flipping back

        // 1. Fire animations immediately
        fireConfetti();

        // 2. Send Email Notification (in the background)
        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                access_key: "90e2027d-79f4-474c-9e1c-96f33e7cc7f2",
                subject: "✨ Friendship Accepted! ✨",
                message: "Great news! She clicked 'YES' on your Friendship Card! 👯‍♀️💖",
                from_name: "Friendship Card",
            }),
        })
            .then(response => console.log("Notification sent!"))
            .catch(error => console.log("Notification failed", error));

        // 3. Change content to celebration
        cardContent.innerHTML = `
            <h2>YAYYY! 🥳</h2>
            <p class="message" style="font-size: 1.3rem;">
                Friendship Accepted! <br>
                Official Besties Forever. 👯‍♀️✨
                <br><br>
                I knew you'd make the right choice! 😉
            </p>
            <div class="sparkles">💖</div>
        `;
    });
});

// Simple Confetti Implementation
function fireConfetti() {
    const canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);

    // Resize canvas to fill screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ctx = canvas.getContext('2d');
    const pieces = [];
    const numberOfPieces = 200;
    const colors = ['#ff9a9e', '#a18cd1', '#fbc2eb', '#fad0c4', '#fff'];

    for (let i = 0; i < numberOfPieces; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: Math.random() * 10 + 5,
            h: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 5 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach((p) => {
            ctx.save();
            ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();

            p.y += p.speed;
            p.rotation += p.rotationSpeed;

            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Remove confetti after 5 seconds to save resources
    setTimeout(() => {
        canvas.remove();
    }, 5000);
}

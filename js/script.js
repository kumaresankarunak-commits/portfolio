$(document).ready(function () {
    /* ==========================================
       HACKER TERMINAL LOADING SEQUENCE
       ========================================== */
    const loadingLines = [
        "Initializing core decrypter system...",
        "Establishing handshake with gateway 192.168.10.45...",
        "Connection: SECURE (AES_256_GCM_SHA384)",
        "Checking integrity parameters...",
        "  - BCA Academic Registry (TBML College) ... FOUND",
        "  - Livewire Security Syllabus ... DECRYPTED",
        "  - MERN Stack Deployment Modules ... MOUNTED",
        "Loading firewall analytics database...",
        "[========================================] 100%",
        "Authentication successful.",
        "Executing: guest@kumaresan.sec:~$ run portfolio.sh"
    ];

    const $terminalBody = $("#loader-terminal-body");
    let lineIndex = 0;

    function printLoaderLine() {
        if (lineIndex < loadingLines.length) {
            let lineText = loadingLines[lineIndex];
            let $newLine = $("<div class='mb-2'></div>");
            $terminalBody.append($newLine);
            
            // Typewriter effect for loader line
            let charIndex = 0;
            function typeChar() {
                if (charIndex < lineText.length) {
                    $newLine.text($newLine.text() + lineText.charAt(charIndex));
                    charIndex++;
                    setTimeout(typeChar, 10);
                } else {
                    lineIndex++;
                    $terminalBody.scrollTop($terminalBody[0].scrollHeight);
                    setTimeout(printLoaderLine, 150);
                }
            }
            typeChar();
        } else {
            // End loader overlay after completion
            setTimeout(function () {
                $("#loader-overlay").css({
                    "opacity": "0",
                    "visibility": "hidden"
                });
                $("body").css("overflow-y", "auto");
                
                // Initialize scroll reveals and other animations
                initAnimations();
            }, 600);
        }
    }

    // Disable body scroll while loading
    $("body").css("overflow-y", "hidden");
    // Start printing loading lines
    printLoaderLine();

    /* ==========================================
       CANVAS 1: MATRIX DIGITAL RAIN
       ========================================== */
    const matrixCanvas = document.getElementById("matrix-canvas");
    const mCtx = matrixCanvas.getContext("2d");

    function resizeMatrixCanvas() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
    }
    resizeMatrixCanvas();
    window.addEventListener("resize", resizeMatrixCanvas);

    const matrixChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ";
    const fontSize = 14;
    let columns = Math.floor(matrixCanvas.width / fontSize);
    let drops = Array(columns).fill(1);

    function drawMatrixRain() {
        // Semi-transparent background to create trail effect
        mCtx.fillStyle = "rgba(5, 5, 5, 0.05)";
        mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

        // Green glowing characters
        mCtx.fillStyle = "#00ff88";
        mCtx.font = fontSize + "px 'Share Tech Mono'";

        for (let i = 0; i < drops.length; i++) {
            const char = matrixChars.charAt(Math.floor(Math.random() * matrixChars.length));
            const x = i * fontSize;
            const y = drops[i] * fontSize;

            mCtx.fillText(char, x, y);

            // Random resetting of droplets once they reach bottom
            if (y > matrixCanvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(drawMatrixRain, 33);

    /* ==========================================
       CANVAS 2: INTERACTIVE CYBER PARTICLES
       ========================================== */
    const particlesCanvas = document.getElementById("particles-canvas");
    const pCtx = particlesCanvas.getContext("2d");

    function resizeParticlesCanvas() {
        particlesCanvas.width = window.innerWidth;
        particlesCanvas.height = window.innerHeight;
    }
    resizeParticlesCanvas();
    window.addEventListener("resize", resizeParticlesCanvas);

    let particleArray = [];
    const maxParticles = 60;
    const mouse = {
        x: null,
        y: null,
        radius: 150
    };

    // Track mouse coordinates
    window.addEventListener("mousemove", function (event) {
        mouse.x = event.x;
        mouse.y = event.y;
        
        // Move mouse glow overlay
        $("#mouse-glow").css({
            left: event.clientX + "px",
            top: event.clientY + "px"
        });
    });

    window.addEventListener("mouseout", function () {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * particlesCanvas.width;
            this.y = Math.random() * particlesCanvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() * 1.5) - 0.75;
            this.speedY = (Math.random() * 1.5) - 0.75;
            this.color = Math.random() > 0.5 ? "#00ff88" : "#00d9ff";
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Bounce back from boundaries
            if (this.x > particlesCanvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > particlesCanvas.height || this.y < 0) this.speedY = -this.speedY;
        }
        draw() {
            pCtx.fillStyle = this.color;
            pCtx.beginPath();
            pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            pCtx.fill();
        }
    }

    function initParticles() {
        particleArray = [];
        for (let i = 0; i < maxParticles; i++) {
            particleArray.push(new Particle());
        }
    }
    initParticles();

    function connectParticles() {
        let opacityValue = 1;
        for (let a = 0; a < particleArray.length; a++) {
            for (let b = a; b < particleArray.length; b++) {
                let dx = particleArray[a].x - particleArray[b].x;
                let dy = particleArray[a].y - particleArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                // Connect general particles that are close
                if (distance < 90) {
                    opacityValue = 1 - (distance / 90);
                    pCtx.strokeStyle = particleArray[a].color === "#00ff88" 
                        ? `rgba(0, 255, 136, ${opacityValue * 0.15})`
                        : `rgba(0, 217, 255, ${opacityValue * 0.15})`;
                    pCtx.lineWidth = 0.8;
                    pCtx.beginPath();
                    pCtx.moveTo(particleArray[a].x, particleArray[a].y);
                    pCtx.lineTo(particleArray[b].x, particleArray[b].y);
                    pCtx.stroke();
                }
            }

            // Connect particles to mouse
            if (mouse.x !== null && mouse.y !== null) {
                let dxMouse = particleArray[a].x - mouse.x;
                let dyMouse = particleArray[a].y - mouse.y;
                let distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
                if (distMouse < mouse.radius) {
                    let mouseOpacity = 1 - (distMouse / mouse.radius);
                    pCtx.strokeStyle = `rgba(0, 217, 255, ${mouseOpacity * 0.25})`;
                    pCtx.lineWidth = 1;
                    pCtx.beginPath();
                    pCtx.moveTo(particleArray[a].x, particleArray[a].y);
                    pCtx.lineTo(mouse.x, mouse.y);
                    pCtx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        pCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
        for (let i = 0; i < particleArray.length; i++) {
            particleArray[i].update();
            particleArray[i].draw();
        }
        connectParticles();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    /* ==========================================
       HERO TYPEWRITER SUBTITLE
       ========================================== */
    const roles = [
        "Cybersecurity Trainer at Livewire",
        "Ethical Hacker & Pentester",
        "Full Stack MERN Developer",
        "SOC Security Analyst"
    ];
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const typewriterSpeed = 80;
    const deleteSpeed = 40;
    const delayBetweenRoles = 2000;

    function handleTypewriter() {
        const currentRole = roles[roleIdx];
        const $typewriterEl = $("#typewriter");

        if (!isDeleting) {
            $typewriterEl.text(currentRole.substring(0, charIdx + 1));
            charIdx++;

            if (charIdx === currentRole.length) {
                isDeleting = true;
                setTimeout(handleTypewriter, delayBetweenRoles);
            } else {
                setTimeout(handleTypewriter, typewriterSpeed);
            }
        } else {
            $typewriterEl.text(currentRole.substring(0, charIdx - 1));
            charIdx--;

            if (charIdx === 0) {
                isDeleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                setTimeout(handleTypewriter, 500);
            } else {
                setTimeout(handleTypewriter, deleteSpeed);
            }
        }
    }
    setTimeout(handleTypewriter, 1500); // delay start slightly

    /* ==========================================
       SCROLL REVEAL & STAT COUNTERS & NAV ACTIVE
       ========================================== */
    function initAnimations() {
        // Tag target elements for reveal styling
        $("section, .stat-card, .skills-card, .service-card, .project-card, .timeline-panel").addClass("reveal-item");

        const observerOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const $target = $(entry.target);
                    $target.addClass("revealed");
                    
                    // Trigger custom logic depending on component type
                    if ($target.hasClass("skills-card")) {
                        animateProgressBars($target);
                    }
                    if ($target.attr("id") === "about") {
                        animateCounters();
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        $(".reveal-item").each(function () {
            observer.observe(this);
        });
    }

    // Scroll listener for sticky active nav link & shadow
    $(window).scroll(function () {
        const scrollPos = $(window).scrollTop();
        
        // Sticky nav transition
        if (scrollPos > 50) {
            $("#main-nav").addClass("nav-scrolled");
        } else {
            $("#main-nav").removeClass("nav-scrolled");
        }

        // Active link tracking
        $("section").each(function () {
            const top = $(this).offset().top - 100;
            const bottom = top + $(this).outerHeight();
            const id = $(this).attr("id");

            if (scrollPos >= top && scrollPos <= bottom) {
                $("#main-nav .nav-link").removeClass("active");
                $(`#main-nav .nav-link[href="#${id}"]`).addClass("active");
            }
        });
    });

    // Custom stats counter animation
    let countersAnimated = false;
    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        $(".stat-value").each(function () {
            const $this = $(this);
            const target = parseInt($this.data("target"));
            
            $({ countNum: 0 }).animate({ countNum: target }, {
                duration: 2000,
                easing: "swing",
                step: function () {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function () {
                    $this.text(target + "+");
                }
            });
        });
    }

    // Skills custom progress loader
    function animateProgressBars($card) {
        $card.find(".progress-bar-fill").each(function () {
            const $bar = $(this);
            const targetWidth = $bar.data("width");
            $bar.animate({ width: targetWidth }, 1200);
        });
    }

    /* ==========================================
       DASHBOARD PORTFOLIO FILTERING
       ========================================== */
    $(".filter-btn").click(function () {
        // Toggle active button highlight
        $(".filter-btn").removeClass("active-filter");
        $(this).addClass("active-filter");

        const selectedFilter = $(this).data("filter");
        const $projectItems = $(".project-item");

        if (selectedFilter === "all") {
            $projectItems.fadeOut(300, function () {
                $projectItems.fadeIn(300);
            });
        } else {
            $projectItems.fadeOut(300, function () {
                $projectItems.each(function () {
                    if ($(this).data("category") === selectedFilter) {
                        $(this).fadeIn(300);
                    }
                });
            });
        }
    });

    /* ==========================================
       SECURE CONTACT TRANSMISSION (FORM SIMULATOR)
       ========================================== */
    $("#cyber-contact-form").on("submit", function (e) {
        e.preventDefault();

        const name = $("#contact-name").val();
        const email = $("#contact-email").val();
        const subject = $("#contact-subject").val();
        const message = $("#contact-message").val();

        if (!name || !email || !subject || !message) return;

        const $submitBtn = $("#submit-btn");
        const $formConsole = $("#form-console");

        // UI state lock
        $submitBtn.prop("disabled", true).text("TRANSMITTING PAYLOAD...");
        $formConsole.removeClass("d-none").empty();

        const logs = [
            `[INIT] Handshaking secure transmission socket to server...`,
            `[PREP] Compiling data parameters (Source: ${name}, Reply: ${email})...`,
            `[CRYPT] Wrapping payload in AES-256-GCM envelop cipher...`,
            `[ROUTING] Relaying packets through nodes... OK`,
            `[SENT] Payload transmission successful. HTTP 200 OK.`,
            `[STATUS] Connection Terminated. Message stored in Kumaresan's mailbox.`
        ];

        let logIdx = 0;
        function printFormConsoleLogs() {
            if (logIdx < logs.length) {
                let $logLine = $("<div class='mb-1 text-neon-green'></div>");
                $formConsole.append($logLine);

                let charIdx = 0;
                let text = logs[logIdx];

                function typeLogChar() {
                    if (charIdx < text.length) {
                        $logLine.text($logLine.text() + text.charAt(charIdx));
                        charIdx++;
                        setTimeout(typeLogChar, 8);
                    } else {
                        logIdx++;
                        $formConsole.scrollTop($formConsole[0].scrollHeight);
                        setTimeout(printFormConsoleLogs, 250);
                    }
                }
                typeLogChar();
            } else {
                // Clear inputs and reset button state
                $("#cyber-contact-form")[0].reset();
                $submitBtn.prop("disabled", false).html("<i class='fa-solid fa-paper-plane me-2'></i>TRANSMIT PAYLOAD (SEND)");
                
                // Hide console after 8 seconds
                setTimeout(function () {
                    $formConsole.fadeOut(500, function () {
                        $formConsole.addClass("d-none").show();
                    });
                }, 8000);
            }
        }
        printFormConsoleLogs();
    });

    // Populate dynamic footer year
    $("#current-year").text(new Date().getFullYear());
});

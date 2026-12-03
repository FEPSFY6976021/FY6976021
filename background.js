
/* ==========================================
   LUXURY FULL-PAGE BACKGROUND TRANSITIONS
   ========================================== */

/* Remove the original page background */
html, body {
    margin: 0;
    min-height: 100%;
    background: transparent !important;
}

/* Background layers */
.background-layer {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100vh;

    z-index: 0;
    pointer-events: none;

    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;

    opacity: 0;
    transition: opacity 1.8s ease-in-out;
}

/* Active background */
.background-layer.active {
    opacity: 1;
}

/* Soft overlay for text readability */
.background-layer::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.68);
}

/* ==========================================
   ADD YOUR SIX BACKGROUND IMAGES HERE
   ========================================== */

#bg-Abstract {
    background-image: url("");
}

#bg-Introduction {
    background-image: url("");
}

#bg-Scours {
    background-image: url("");
}

#bg-Piers {
    background-image: url("");
}

#bg-Natural {
    background-image: url("");
}

#bg-Reference {
    background-image: url("");
}

/* Keep all existing website content above backgrounds */
body > *:not(.background-layer) {
    position: relative;
    z-index: 1;
}

/* Remove the existing white header background */
.site-header {
    background: transparent !important;
}

/* Make main content transparent */
.main-content {
    background: transparent !important;
}

/* Remove unwanted white content panels */
.section-text {
    background: transparent !important;
}

/* Smooth scrolling */
html {
    scroll-behavior: smooth;
}

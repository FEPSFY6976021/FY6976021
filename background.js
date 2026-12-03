
document.addEventListener("DOMContentLoaded", function () {

    // Your existing website sections
    const sections = [
        "Abstract",
        "Introduction",
        "Scours",
        "Piers",
        "Natural",
        "Reference"
    ];

    // Give the existing header a class
    const header = document.querySelector("body > div");
    if (header) header.classList.add("site-header");

    // Create background layers
    sections.forEach(section => {
        const layer = document.createElement("div");

        layer.className = "background-layer";
        layer.id = "bg-" + section;

        document.body.prepend(layer);
    });

    // Find your existing section headings using their actual HTML IDs
    const headings = sections.map(id =>
        document.getElementById(id)
    ).filter(Boolean);

    function updateBackground() {

        let currentSection = sections[0];

        headings.forEach(heading => {

            const position = heading.getBoundingClientRect().top;

            if (position <= window.innerHeight * 0.45) {
                currentSection = heading.id;
            }

        });

        document.querySelectorAll(".background-layer").forEach(layer => {

            layer.classList.toggle(
                "active",
                layer.id === "bg-" + currentSection
            );

        });
    }

    window.addEventListener("scroll", updateBackground, {
        passive: true
    });

    window.addEventListener("resize", updateBackground);

    updateBackground();

});

document.addEventListener("DOMContentLoaded", function () {

    const sections = [
        "abstract",
        "introduction",
        "scours",
        "piers",
        "environment",
        "reference"
    ];

    // Create background layers automatically
    sections.forEach(section => {
        const layer = document.createElement("div");

        layer.className = "background-layer";
        layer.id = "bg-" + section;

        document.body.prepend(layer);
    });

    const headings = Array.from(document.querySelectorAll("h1, h2, h3"));

    const sectionHeadings = {
        "abstract": "abstract",
        "introduction": "introduction",
        "scours": "scours",
        "bridge structural piers": "piers",
        "enviromental factors": "environment",
        "environmental factors": "environment",
        "reference": "reference"
    };

    const headingSections = headings
        .map(heading => ({
            element: heading,
            section: sectionHeadings[
                heading.textContent.trim().toLowerCase()
            ]
        }))
        .filter(item => item.section);

    function updateBackground() {

        let currentSection = "abstract";

        headingSections.forEach(item => {
            const position = item.element.getBoundingClientRect().top;

            if (position <= window.innerHeight * 0.45) {
                currentSection = item.section;
            }
        });

        document.querySelectorAll(".background-layer")
            .forEach(layer => {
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

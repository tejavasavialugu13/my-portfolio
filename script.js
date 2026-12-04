
/* ==================================
   1. THEME SWITCHER
================================== */

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    if (isLight) {
        localStorage.setItem("portfolioTheme", "light");
        themeToggle.textContent = "☾";
    } else {
        localStorage.setItem("portfolioTheme", "dark");
        themeToggle.textContent = "☀";
    }

});


/* ==================================
   2. MOBILE NAVIGATION
================================== */

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* ==================================
   3. SKILLS DATA
================================== */

const defaultSkills = [
    {
        name: "HTML",
        category: "Frontend"
    },
    {
        name: "CSS",
        category: "Frontend"
    },
    {
        name: "JavaScript",
        category: "Programming"
    },
    {
        name: "Python",
        category: "Programming"
    },
    {
        name: "SQL",
        category: "Database"
    },
    {
        name: "AI / ML",
        category: "Artificial Intelligence"
    }
];


/* ==================================
   4. LOAD SAVED SKILLS
================================== */

let skills = [];

try {

    const savedSkills = localStorage.getItem("portfolioSkills");

    skills = savedSkills
        ? JSON.parse(savedSkills)
        : defaultSkills;

    if (!Array.isArray(skills)) {
        skills = defaultSkills;
    }

} catch (error) {

    skills = defaultSkills;

}


/* ==================================
   5. DISPLAY SKILLS
================================== */

const skillsContainer = document.getElementById("skills-container");

function displaySkills() {

    skillsContainer.innerHTML = "";

    skills.forEach(function(skill, index) {

        const card = document.createElement("div");

        card.classList.add("skill-card");

        const details = document.createElement("div");

        const name = document.createElement("span");

        name.classList.add("skill-name");

        name.textContent = skill.name;

        const category = document.createElement("span");

        category.classList.add("skill-category");

        category.textContent = skill.category;

        details.appendChild(name);

        details.appendChild(category);

        const removeButton = document.createElement("button");

        removeButton.classList.add("remove-skill");

        removeButton.textContent = "×";

        removeButton.setAttribute("aria-label", "Remove " + skill.name);

        removeButton.addEventListener("click", function() {

            removeSkill(index);

        });

        card.appendChild(details);

        card.appendChild(removeButton);

        skillsContainer.appendChild(card);

    });

}


/* ==================================
   6. SAVE SKILLS
================================== */

function saveSkills() {

    localStorage.setItem("portfolioSkills", JSON.stringify(skills));

}


/* ==================================
   7. ADD NEW SKILL
================================== */

const addSkillButton = document.getElementById("add-skill");

const newSkillInput = document.getElementById("new-skill");

const skillMessage = document.getElementById("skill-message");

addSkillButton.addEventListener("click", function() {

    const skillName = newSkillInput.value.trim();

    if (skillName === "") {

        skillMessage.textContent = "Please enter a skill.";

        return;

    }

    const alreadyExists = skills.some(function(skill) {

        return skill.name.toLowerCase() === skillName.toLowerCase();

    });

    if (alreadyExists) {

        skillMessage.textContent = "This skill already exists.";

        return;

    }

    skills.push({
        name: skillName,
        category: "Additional Skill"
    });

    saveSkills();

    displaySkills();

    newSkillInput.value = "";

    skillMessage.textContent = "Skill added successfully!";

});


/* ==================================
   8. REMOVE SKILL
================================== */

function removeSkill(index) {

    skills.splice(index, 1);

    saveSkills();

    displaySkills();

    skillMessage.textContent = "Skill removed successfully.";

}


/* ==================================
   9. ENTER KEY SUPPORT
================================== */

newSkillInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addSkillButton.click();

    }

});


/* ==================================
   10. DISPLAY SKILLS INITIALLY
================================== */

displaySkills();


/* ==================================
   11. CONTACT FORM
================================== */

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();

    const email = document.getElementById("contact-email").value.trim();

    const message = document.getElementById("contact-message").value.trim();

    const recipient = "YOUR_EMAIL@example.com";

    const subject = encodeURIComponent("Portfolio Contact from " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    formMessage.textContent = "Opening your email application...";

    const mailtoLink =
        "mailto:" + recipient +
        "?subject=" + subject +
        "&body=" + body;

    window.location.href = mailtoLink;

});


/* ==================================
   12. CURRENT YEAR
================================== */

document.getElementById("current-year").textContent =
    new Date().getFullYear();


/* ==================================
   13. CONSOLE MESSAGE
================================== */

console.log("Welcome to Teju's Portfolio!");

console.log("Portfolio loaded successfully.");

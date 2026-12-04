const reviews = [
    {
        name: "Capt. Meera Nair",
        role: "Operations Supervisor",
        rating: "★★★★★ (5/5)",
        comment: "Bottleneck Radar removed the radio guesswork. We immediately see when catering or maintenance is blocking boarding across all four gates."
    },
    {
        name: "Arjun Patel",
        role: "Refueling Supervisor",
        rating: "★★★★★ (5/5)",
        comment: "Cross-Team Dependency Alerts tell my crew the exact minute Maintenance clears the panel—zero wasted minutes waiting on the apron."
    },
    {
        name: "Neha Joshi",
        role: "Cabin Cleaning Coordinator",
        rating: "★★★★☆ (4/5)",
        comment: "The Why Is This Priority breakdown makes coordination transparent for every team without cluttering our shift view."
    }
];


const reviewForm = document.getElementById("review-form");
const reviewsListEl = document.getElementById("reviews-list");


function renderReviews() {
    reviewsListEl.textContent = "";

    reviews.forEach(function (rev) {

        const card = document.createElement("div");
        card.classList.add("review-card");

        const top = document.createElement("div");
        top.classList.add("review-top");

        const authorWrap = document.createElement("div");

        const nameEl = document.createElement("strong");
        nameEl.textContent = rev.name;

        const roleEl = document.createElement("span");
        roleEl.classList.add("review-role");
        roleEl.textContent = rev.role;

        authorWrap.appendChild(nameEl);
        authorWrap.appendChild(roleEl);

        const starsEl = document.createElement("span");
        starsEl.classList.add("review-stars");
        starsEl.textContent = rev.rating;

        top.appendChild(authorWrap);
        top.appendChild(starsEl);

        const textEl = document.createElement("p");
        textEl.classList.add("review-text");
        textEl.textContent = rev.comment;

        card.appendChild(top);
        card.appendChild(textEl);

        reviewsListEl.appendChild(card);

    });
}


reviewForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const newReview = {
        name: document.getElementById("rev-name").value.trim(),
        role: document.getElementById("rev-role").value,
        rating: document.getElementById("rev-rating").value,
        comment: document.getElementById("rev-comment").value.trim()
    };

    if (newReview.name === "" || newReview.comment === "") {
        return;
    }

    reviews.unshift(newReview);
    reviewForm.reset();
    renderReviews();

});


renderReviews();
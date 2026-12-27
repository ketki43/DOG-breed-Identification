let model;

// Load the MobileNet model
async function loadModel() {
    model = await mobilenet.load();
    console.log("Model loaded successfully");
}

loadModel();

// Predict button click handler
document.getElementById('predict-button').addEventListener('click', async function () {
    const fileInput = document.getElementById('dog-image');

    if (fileInput.files.length === 0) {
        alert('Please upload a picture of your dog.');
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = async function (e) {
        const img = new Image();
        img.src = e.target.result;

        img.onload = async function () {
            const predictions = await model.classify(img);
            const topPrediction = predictions[0];

            const breed = dogBreeds.find(b => 
                topPrediction.className.toLowerCase().includes(b.name.toLowerCase())
            );

            let resultData = {};

            if (breed) {
                resultData = {
                    name: breed.name,
                    info: breed.info,
                    origin: breed.origin,
                    diet: breed.diet,
                    temperature: breed.temperature,
                    image: e.target.result
                };
            } else {
                resultData = {
                    name: topPrediction.className,
                    info: "Sorry, we don't have detailed information about this breed.",
                    origin: "Unknown",
                    diet: "Unknown",
                    temperature: "Unknown",
                    image: e.target.result
                };
            }

            localStorage.setItem("predictionResult", JSON.stringify(resultData));
            window.location.href = "result.html";
        };
    };

    reader.readAsDataURL(file);
});

// FAQ toggle functionality
document.querySelectorAll('.accordion-item').forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
        item.classList.toggle('active');

        const icon = header.querySelector('i');
        icon.classList.toggle('fa-chevron-down');
        icon.classList.toggle('fa-chevron-up');
    });
});

// Fun Facts logic
const facts = [
    "The Basenji, known as the 'barkless dog,' actually makes a unique yodel-like sound instead of barking.",
    "Dalmatians are born completely white and develop their distinctive spots as they grow older.",
    "The Greyhound is the fastest dog breed, capable of reaching speeds up to 45 miles per hour.",
    "Chow Chows and Shar Peis have unique blue-black tongues, unlike any other dog breeds.",
    "The Labrador Retriever has been the most popular dog breed in the United States for over 30 years.",
    "The Poodle comes in three sizes: Standard, Miniature, and Toy, and is known for its intelligence and hypoallergenic coat.",
    "The Beagle's incredible sense of smell makes it one of the best breeds for detection work, including sniffing out contraband and tracking.",
    "The Shih Tzu was bred to resemble a lion, and its name means 'lion dog' in Chinese.",
    "The Dachshund, also known as the 'wiener dog,' was originally bred to hunt badgers and other burrowing animals.",
    "The Border Collie is considered the most intelligent dog breed and excels in various dog sports and activities."
];

const colors = [
    "bg-blue-100", "bg-green-100", "bg-yellow-100", "bg-red-100", "bg-purple-100",
    "bg-pink-100", "bg-indigo-100", "bg-teal-100", "bg-orange-100", "bg-gray-100"
];

function getRandomFacts() {
    const shuffledFacts = facts.sort(() => 0.5 - Math.random());
    return shuffledFacts.slice(0, 5);
}

function refreshFacts() {
    const factsList = document.getElementById('facts-list');
    factsList.innerHTML = '';
    const newFacts = getRandomFacts();

    newFacts.forEach((fact, index) => {
        const factDiv = document.createElement('div');
        factDiv.className = `${colors[index % colors.length]} p-4 rounded-lg shadow-md`;
        factDiv.innerHTML = `<p class="text-gray-700">${fact}</p>`;
        factsList.appendChild(factDiv);
    });
}

document.getElementById('refresh-facts').addEventListener('click', refreshFacts);
refreshFacts(); // Initial load

// Comment and Rating System
document.addEventListener("DOMContentLoaded", () => {
    const stars = document.querySelectorAll(".star");
    const ratingInput = document.getElementById("rating");
    const commentForm = document.getElementById("comment-form");
    const commentList = document.getElementById("comments-list");

    let selectedRating = 0;

    // Star Rating Click Event
    stars.forEach((star, index) => {
        star.addEventListener("click", function () {
            selectedRating = index + 1;
            ratingInput.value = selectedRating;

            stars.forEach(s => s.classList.remove("text-yellow-500"));
            for (let i = 0; i < selectedRating; i++) {
                stars[i].classList.add("text-yellow-500");
            }
        });
    });

    // Handle Comment Submission
    commentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const commentText = document.getElementById("comment-input").value;

        if (!commentText.trim() || selectedRating === 0) {
            alert("Please enter a comment and select a rating.");
            return;
        }

        const userName = localStorage.getItem("userName") || "Anonymous";
        const userEmail = localStorage.getItem("userEmail") || "No Email";
        const userAvatar = localStorage.getItem("userAvatar") || "https://via.placeholder.com/50";

        const commentElement = document.createElement("div");
        commentElement.classList.add("bg-white", "p-3", "rounded-lg", "shadow-md");

        commentElement.innerHTML = `
            <div class="flex items-center mb-2">
                <img src="${userAvatar}" class="w-12 h-12 rounded-full border-2 border-blue-500" alt="User Avatar">
                <div class="ml-2">
                    <h3 class="font-bold">${userName}</h3>
                    <p class="text-gray-500 text-xs">${userEmail}</p>
                </div>
            </div>
            <p class="text-gray-700 text-sm">${commentText}</p>
            <p class="text-yellow-500 text-4xl mt-2">
                ${"★".repeat(selectedRating)}${"☆".repeat(5 - selectedRating)}
            </p>
        `;

        commentList.prepend(commentElement);

        document.getElementById("comment-input").value = "";
        selectedRating = 0;
        ratingInput.value = "0";
        stars.forEach(s => s.classList.remove("text-yellow-500"));
    });
});

// Dropdown Menu functionality
document.getElementById('menu-button').addEventListener('click', function () {
    const dropdownMenu = document.getElementById('dropdown-menu');
    dropdownMenu.classList.toggle('hidden');
});

// Extra accordion fallback logic (for certain views)
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        button.classList.toggle('active');
        const content = button.nextElementSibling;

        content.style.display = content.style.display === 'flex' ? 'none' : 'flex';
    });
});

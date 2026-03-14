// JavaScript for Wildlife Attraction Website

// Function to show info about an animal
function showAnimalInfo(animalName) {
  const animalData = {
    Elephant: "Elephants are the largest land animals and are known for their intelligence and social behavior.",
    Tiger: "Tigers are endangered species; we focus on habitat preservation and breeding programs.",
    'Local Birds': "Our aviary features local bird species and promotes awareness about habitat protection."
  };

  alert(animalData[animalName] || "Information not available for this animal.");
}

// Function to highlight animal card on hover
function highlightCard(cardId) {
  const card = document.getElementById(cardId);
  card.style.backgroundColor = "#d0ffd0"; // light green highlight
}

function removeHighlight(cardId) {
  const card = document.getElementById(cardId);
  card.style.backgroundColor = "#f0fff0"; // original background
}

// Function to display current open hours
function displayOpenHours() {
  const openHours = "We are open daily from 9 AM to 6 PM.";
  document.getElementById("hours").innerText = openHours;
}

// Function to toggle animal descriptions
function toggleDescription(descId) {
  const desc = document.getElementById(descId);
  if (desc.style.display === "none" || desc.style.display === "") {
    desc.style.display = "block";
  } else {
    desc.style.display = "none";
  }
}

// Example: Add event listeners after DOM loads
document.addEventListener("DOMContentLoaded", function() {
  displayOpenHours();

  // Example: attach click listeners for learn more buttons
  const buttons = document.querySelectorAll(".learn-more");
  buttons.forEach(btn => {
    btn.addEventListener("click", function() {
      const animal = btn.getAttribute("data-animal");
      showAnimalInfo(animal);
    });
  });
});
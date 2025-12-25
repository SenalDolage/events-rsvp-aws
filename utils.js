const API_BASE_URL =
  "https://....................amazonaws.com";

// Format a date string into a more readable format
// like “Friday, November 7, 2025”. If no date is available, it shows “Date TBA”.
function formatDate(dateString) {
  if (!dateString) return "Date TBA!";
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Format a time string into a more readable format (e.g. “10:30 AM”)
function formatTime(timeString) {
  if (!timeString) return "Time TBA!";
  return new Date(timeString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Close the modal
function closeModal() {
  const modal = document.getElementById("eventModal");
  if (modal) {
    modal.style.display = "none";
  }
}

// Close the modal when clicking outside of it
window.onclick = function (event) {
  const modal = document.getElementById("eventModal");
  if (modal && event.target === modal) {
    closeModal();
  }
};

// Make an API call
async function apiCall(route, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${route}`, options);
    const data = await response.json();

    if (!response) {
      const errorMessage = response.message || response.status;
      throw new Error(errorMessage);
    }
    return data;
  } catch (error) {
    console.error("Error", error);
    throw error;
  }
}

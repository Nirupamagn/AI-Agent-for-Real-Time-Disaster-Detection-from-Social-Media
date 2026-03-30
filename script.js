function analyzeTweet() {
  const tweet = document.getElementById("tweetInput").value.toLowerCase();

  if (!tweet.trim()) {
    alert("Please enter a tweet.");
    return;
  }

  // Keywords for detection
  const disasterKeywords = [
    "earthquake", "flood", "fire", "cyclone", "tsunami",
    "landslide", "hurricane", "storm", "eruption",
    "explosion", "collapse", "emergency", "accident",
    "chemical", "radiation", "disaster", "panic"
  ];

  let detected = false;
  for (let word of disasterKeywords) {
    if (tweet.includes(word)) {
      detected = true;
      break;
    }
  }

  if (detected) {
    window.location.href = "disaster.html";
  } else {
    window.location.href = "nodisaster.html";
  }
}

function showAdvice(response) {
  console.log("advice generated", response);

  let adviceElement = document.getElementById("advice-text");
  let instructionsInput = document.querySelector("#instructions-input").value;

  let lines = response.data.answer
    .split("\n")
    .filter((line) => line.trim() !== "");

  // ✅ Add fade-out + slide-up to blinking message
  adviceElement.classList.add("fade-out");

  // Wait for fade-out (1s), then replace with advice typing
  setTimeout(() => {
    adviceElement.classList.remove("blinking", "fade-out");
    adviceElement.innerHTML = "";

    let typewriter = new Typewriter(adviceElement, {
      autoStart: true,
      cursor: "",
      delay: 20,
      loop: false,
      deleteSpeed: 999999,
    });

    lines.forEach((line) => {
      typewriter = typewriter.typeString(line + "<br>").pauseFor(300);
    });

    typewriter.start();
  }, 1000);
}

function generateAdvice(event) {
  event.preventDefault();
  let instructionsInput = document.querySelector("#instructions-input");
  let apiKey = "39a3014fd34afe90bc14c4tc7oed280d";
  let prompt = `Generate a travel advice for ${instructionsInput.value}`;
  let context =
    "You are a travel guide. You provide detailed and engaging travel advice for various destinations around the world. Your advice includes must-see attractions, local culture, cuisine recommendations, and travel tips to help travelers make the most of their visit.";

  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${encodeURIComponent(
    prompt
  )}&context=${encodeURIComponent(context)}&key=${apiKey}`;

  let adviceContainer = document.getElementById("advice-container");
  let adviceElement = document.getElementById("advice-text");

  adviceContainer.style.display = "block";

  // ✅ Show blinking animation BEFORE advice arrives
  adviceElement.innerHTML = "Generating your travel guide ✈️...";
  adviceElement.classList.add("blinking");

  console.log("Generating travel advice with the following parameters:");
  console.log(`Prompt: ${prompt}`);
  console.log(`Context: ${context}`);

  axios.get(apiURL).then(showAdvice);
}

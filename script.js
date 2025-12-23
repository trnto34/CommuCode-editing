const btnPrimary = document.getElementById("btn-primary");

btnPrimary.addEventListener("click", (event) => {
  event.preventDefault();
  downloadOS("windows");
});
// Download function

function downloadOS(os) {
  const link = document.createElement("a");
  link.href = "commucode.txt";
  link.download = "commucode.txt";
  link.click();
}
// Browser detection
const ua = navigator.userAgent;

if (ua.includes("Chrome") && !ua.includes("Edge") && !ua.includes("OPR")) {
  console.log("User is on Chrome");
} else if (ua.includes("Firefox")) {
  console.log("User is on Firefox");
} else if (ua.includes("Safari") && !ua.includes("Chrome")) {
  console.log("User is on Safari");
} else if (ua.includes("Edge")) {
  console.log("User is on Edge");
} else if (ua.includes("OPR") || ua.includes("Opera")) {
  console.log("User is on Opera");
} else {
  console.log("Browser not detected");
}

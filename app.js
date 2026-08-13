const page = document.querySelector(".page");
const heartScene = document.querySelector(".heart-scene");
const openLetter = document.querySelector(".open-letter");
const invitation = document.querySelector(".invitation");
const letter = document.querySelector(".letter");
const title = document.querySelector(".title-block");
const captionMain = document.querySelector(".heart-caption b");
const captionSmall = document.querySelector(".heart-caption i");

function openNote() {
  if (page.classList.contains("is-open")) return;

  page.classList.add("is-open");
  invitation.hidden = true;
  letter.hidden = false;
  title.setAttribute("aria-hidden", "true");
  heartScene.setAttribute("aria-label", "爱心已经收下");
  captionMain.textContent = "已被你收下";
  captionSmall.textContent = "ALWAYS YOURS";

  for (let index = 0; index < 12; index += 1) {
    const spark = document.createElement("span");
    spark.className = "spark";
    spark.style.setProperty("--spark", index);
    spark.setAttribute("aria-hidden", "true");
    heartScene.appendChild(spark);
    window.setTimeout(() => spark.remove(), 1400);
  }
}

heartScene.addEventListener("click", openNote);
openLetter.addEventListener("click", openNote);

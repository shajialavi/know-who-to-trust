(() => {
  "use strict";
  const levels = [
    {en:"Inspired",hi:"प्रेरित"},
    {en:"Confident",hi:"आत्मविश्वासी"},
    {en:"Disengaged",hi:"उदासीन"},
    {en:"Resistant",hi:"प्रतिरोधी"},
    {en:"Irritated",hi:"चिढ़ा हुआ"},
    {en:"Guarded",hi:"सतर्क"},
    {en:"Anxious",hi:"चिंतित"},
    {en:"Sympathetic-withdrawn",hi:"सहानुभूति के साथ पीछे हटना"},
    {en:"Sorrowful",hi:"शोकाकुल"},
    {en:"Numb",hi:"भावशून्य"}
  ];
  const list = document.getElementById("levelList");
  const labels = document.getElementById("orbitLabels");
  const cardNo = document.getElementById("selectedNumber");
  const cardName = document.getElementById("selectedName");
  const cardHindi = document.getElementById("selectedHindi");
  let selected = null;

  // Labels sit on the upper edge of each concentric orbit.
  levels.forEach((level, index) => {
    const n = index + 1;
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.innerHTML = '<span class="level-number">' + String(n).padStart(2,"0") + '</span><span class="level-names">' + level.en + '<small lang="hi">' + level.hi + '</small></span><span class="level-arrow">↗</span>';
    button.setAttribute("aria-label", "Level " + n + ": " + level.en + ", " + level.hi);
    button.addEventListener("click", () => selectLevel(n));
    li.appendChild(button);
    list.appendChild(li);

    const orbitLabel = document.createElement("button");
    orbitLabel.type = "button";
    orbitLabel.className = "orbit-label";
    orbitLabel.style.top = (1 + index * 5) + "%";
    orbitLabel.style.setProperty("--rise-angle", (-7 + index * 0.7) + "deg");
    orbitLabel.style.left = "50%";
    orbitLabel.innerHTML = String(n).padStart(2,"0") + " · " + level.en + "<span lang='hi'>" + level.hi + "</span>";
    orbitLabel.setAttribute("aria-label", "Select " + level.en + " / " + level.hi);
    orbitLabel.addEventListener("click", () => selectLevel(n));
    labels.appendChild(orbitLabel);
  });

  function selectLevel(n) {
    selected = n;
    const level = levels[n - 1];
    document.querySelectorAll(".orbit").forEach(el => el.classList.toggle("active", Number(el.dataset.level) === n));
    [...list.querySelectorAll("button")].forEach((el, i) => el.classList.toggle("selected", i === n - 1));
    [...labels.querySelectorAll("button")].forEach((el, i) => el.classList.toggle("selected", i === n - 1));
    cardNo.textContent = String(n).padStart(2,"0");
    cardName.textContent = level.en;
    cardHindi.textContent = level.hi;
  }

  document.getElementById("resetView").addEventListener("click", () => {
    selected = null;
    document.querySelectorAll(".orbit").forEach(el => el.classList.remove("active"));
    [...list.querySelectorAll("button")].forEach(el => el.classList.remove("selected"));
    [...labels.querySelectorAll("button")].forEach(el => el.classList.remove("selected"));
    cardNo.textContent = "01–10";
    cardName.textContent = "Complete spectrum";
    cardHindi.textContent = "पूरा स्पेक्ट्रम";
  });
  // Start with all ten levels visible and no level preselected.
  cardNo.textContent = "01–10";
  cardName.textContent = "Complete spectrum";
  cardHindi.textContent = "पूरा स्पेक्ट्रम";
})();
// Marking Answers
//Button click Event
document.getElementById("output").addEventListener("click", markanswers);

function markanswers() {
  // Variables
  let type1 = document.getElementById("1").value;
  let respond1 = document.getElementById("resp1");
  let border1 = document.getElementById("1");
  let type2 = document.getElementById("2").value.toLowerCase();
  let respond2 = document.getElementById("resp2");
  let border2 = document.getElementById("2");
  let type3 = document.getElementById("3").value.toLowerCase();
  let respond3 = document.getElementById("resp3");
  let border3 = document.getElementById("3");
  let type4 = document.getElementById("4").value.toLowerCase();
  let respond4 = document.getElementById("resp4");
  let border4 = document.getElementById("4");
  let type5 = document.getElementById("5").value.toLowerCase();
  let respond5 = document.getElementById("resp5");
  let border5 = document.getElementById("5");
  let type6 = document.getElementById("6").value.toLowerCase();
  let respond6 = document.getElementById("resp6");
  let border6 = document.getElementById("6");
  let type7 = document.getElementById("t-or-f").value;
  let respond7 = document.getElementById("resp7");
  let border7 = document.getElementById("t-or-f");
  let res1 = 0;
  let res2 = 0;
  let res3 = 0;
  let res4 = 0;
  let res5 = 0;
  let res6 = 0;
  let res7 = 0;

  if (type1 == "2026") {
    respond1.innerHTML = "Correct";
    respond1.style.color = " green";
    border1.style.border = " 3px solid green";
    res1++;
  } else {
    respond1.innerHTML = "Incorrect";
    respond1.style.color = "red";
    border1.style.border = " 3px solid red";
  }
  if (type2 == "jk" || type2 == "jungkook" || type2 == "jeon jungkook") {
    respond2.innerHTML = "Correct";
    respond2.style.color = "green";
    border2.style.border = " 3px solid green";
    res2++;
  } else {
    respond2.innerHTML = "Incorrect";
    respond2.style.color = "red";
    border2.style.border = " 3px solid red";
  }
  if (type3 == "rm" || type3 == "namjoon" || type3 == "rap monster") {
    respond3.innerHTML = "Correct";
    respond3.style.color = "green";
    border3.style.border = " 3px solid green";
    res3++;
  } else {
    respond3.innerHTML = "Incorrect";
    respond3.style.color = "red";
    border3.style.border = " 3px solid red";
  }
  if (
    type4 == "swim" ||
    type4 == "body to body" ||
    type4 == "hooligan" ||
    type4 == "fyp" ||
    type4 == "aliens" ||
    type4 == "2.0" ||
    type4 == "no.29" ||
    type4 == "merry go round" ||
    type4 == "normal" ||
    type4 == "like animals" ||
    type4 == "they don't know 'bout us" ||
    type4 == "one more night" ||
    type4 == "pleas" ||
    type4 == "into the sun"
  ) {
    respond4.innerHTML = "Correct";
    respond4.style.color = "green";
    border4.style.border = " 3px solid green";
    res4++;
  } else {
    respond4.innerHTML = "Incorrect";
    respond4.style.color = "red";
    border4.style.border = " 3px solid red";
  }
  if (type5 == "suga" || type5 == "yoongi" || type5 == " min yoongi") {
    respond5.innerHTML = "Correct";
    respond5.style.color = "green";
    border5.style.border = " 3px solid green";
    res5++;
  } else {
    respond5.innerHTML = "Incorrect";
    respond5.style.color = "red";
    border5.style.border = " 3px solid red";
  }
  if (type6 == "no more dream") {
    respond6.innerHTML = "Correct";
    respond6.style.color = "green";
    border6.style.border = " 3px solid green";
    res6++;
  } else {
    respond6.innerHTML = "Incorrect";
    respond6.style.color = "red";
    border6.style.border = " 3px solid red";
  }
  if (type7 == "false") {
    respond7.innerHTML = "Correct";
    respond7.style.color = "green";
    border7.style.border = " 3px solid green";
    res7++;
  } else {
    respond7.innerHTML = "Incorrect";
    respond7.style.color = "red";
    border7.style.border = " 3px solid red";
  }

  // Quiz Results
  // Process
  let correctAnswer = res1 + res2 + res3 + res4 + res5 + res6 + res7;

  let percentage = Math.round(correctAnswer * 14.2857142857);

  document.getElementById(
    "score"
  ).innerHTML = `Your Score: ${correctAnswer}/7 (${percentage}%)`;

  // Encouragement responses
  let encourage = document.getElementById("responses");

  if (correctAnswer == 0) {
    encourage.innerHTML = `I bet you didn't evem open the "About Page".`;
  } else if (correctAnswer == 1) {
    encourage.innerHTML = `Your,re not an Army are you...`;
  } else if (correctAnswer == 2) {
    encourage.innerHTML = `Read the questions carefully next time.`;
  } else if (correctAnswer == 3) {
    encourage.innerHTML = `Nice try, u can do better tho.`;
  } else if (correctAnswer == 4) {
    encourage.innerHTML = `You're doing good!`;
  } else if (correctAnswer == 5) {
    encourage.innerHTML = `Good try!`;
  } else if (correctAnswer == 6) {
    encourage.innerHTML = `Ahh so close to a 100%.`;
  } else {
    encourage.innerHTML = `Woahh, Good Job!`;
  }
}

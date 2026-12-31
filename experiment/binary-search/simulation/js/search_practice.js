var searchArt;
class SearchPracticeArtefact {
  constructor() {
    this.interval = 0;
    this.arrayElements = [];
    this.arrayLength = 0;
    this.finished = false;
    this.elementFound = false;
    this.indexElementFound = -1;
    this.currentIndex = -1;
    this.queryElement = -9999;
    this.randomNumberArray = new Array();
    for (var i = 0; i < 10; ++i) {
      this.randomNumberArray[i] = 0;
    }
    this.start;
    this.end;
    this.mid;
    this.midElementIndexOrder = new Array();
  }
}
function randomise() {
  // adding the card elements into the html page dynamically
  // for(var i=0; i<10;++i)
  // {
  //    var node = document.createElement("div");
  //    node.classList.add("card");
  //    document.getElementById("cards")..appendChild(node);
  // }

  searchArt = new SearchPracticeArtefact();
  for (var i = 0; i < 10; ++i) {
    searchArt.randomNumberArray[i] = Math.floor(Math.random() * 90 + 10);
  }
  searchArt.arrayElements = document.querySelectorAll(".card");
  searchArt.randomNumberArray.sort();

  for (var i = 0; i < 10; ++i) {
    searchArt.arrayElements[i].innerHTML = searchArt.randomNumberArray[i];
    searchArt.arrayElements[i].value = Number(i);
    searchArt.arrayElements[i].style.fontStyle = "normal";
    searchArt.arrayElements[i].style.color = "white";
  }
  init();
}
function writeInstructionMessage(message) {
  document.getElementById("ins").innerHTML = "<h4><b></b></h4><h4>" + message;
}
function init() {
  document.getElementById("answer").onkeyup = function () {
    manage(this);
  };
  document.getElementById("submit").disabled = false;
  document.getElementById("submit").onclick = function () {
    if (checkAnswer()) {
      this.value = "Try Another!";
      this.onclick = function () {
        reload();
      };
    }
  };
  writeInstructionMessage(
    "Enter the order of indices (0 based indexing) the elements of the array will be compared in a binary search for the given Query element!",
  );
  chooseQueryElement();
  document.getElementById("query").value = searchArt.queryElement;
  document.getElementById("query").readOnly = true;
}
function reload() {
  location.reload(true);
}
function getBinarySearchOrder() {
  // Set the Global start and end to represent the entire array as window
  searchArt.midElementIndexOrder = [];
  searchArt.start = 0;
  searchArt.end = searchArt.randomNumberArray.length - 1;

  searchArt.randomNumberArray.sort();
  let start = 0,
    end = searchArt.randomNumberArray.length - 1;
  // Iterate while start not meets end
  while (start <= end) {
    // Find the mid index
    let mid = Math.floor((start + end) / 2);
    searchArt.midElementIndexOrder.push(mid);

    // If element is present at mid, return True
    if (searchArt.randomNumberArray[mid] === searchArt.queryElement)
      return true;
    // Else look in left or right half accordingly
    else if (searchArt.randomNumberArray[mid] < searchArt.queryElement)
      start = mid + 1;
    else end = mid - 1;
  }
  return false;
}
function manage(txt) {
  var bt = document.getElementById("submit");
  bt.disabled = false;
}
function checkAnswer() {
  const queryField = document.getElementById("query");
  if (Number(queryField.value) !== searchArt.queryElement) {
    writeInstructionMessage(
      "The query element was changed. Please use the displayed query element and try again.",
    );
    return false;
  }
  let answer = document.getElementById("answer").value;
  answer = answer.split(/,| /);
  answer = answer.filter(function (element) {
    return element != "";
  });
  if (answer.length === 0) {
    writeInstructionMessage(
      "Please enter the binary search order before checking the answer.",
    );
    return false;
  }
  console.log(answer);
  getBinarySearchOrder();
  if (answer.length != searchArt.midElementIndexOrder.length) {
    var msg = "Wrong Answer, the correct sequence is the following : ";
    for (var j = 0; j < searchArt.midElementIndexOrder.length; ++j) {
      msg += searchArt.midElementIndexOrder[j] + ", ";
    }
    writeInstructionMessage(msg);
    return false;
  }
  for (var i = 0; i < answer.length; ++i) {
    if (answer[i] != searchArt.midElementIndexOrder[i]) {
      var msg = "Wrong Answer, the correct sequence is the following : ";
      for (var j = 0; j < searchArt.midElementIndexOrder.length; ++j) {
        msg += searchArt.midElementIndexOrder[j] + ", ";
      }
      writeInstructionMessage(msg);
      return false;
    }
  }
  writeInstructionMessage("Correct Answer, Great Job!");
  return true;
}
function chooseQueryElement() {
  // Half of the queries are in the array; the others are absent values in
  // the same range (10-99), so both outcomes need a real binary search.
  if (getRandomInt(2)) {
    searchArt.queryElement = searchArt.randomNumberArray[getRandomInt(10)];
  } else {
    do {
      searchArt.queryElement = 10 + getRandomInt(90);
    } while (searchArt.randomNumberArray.includes(searchArt.queryElement));
  }
}
function getRandomInt(max) {
  return Math.floor(Math.random() * Math.floor(max));
}

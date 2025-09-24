// ===== Cache DOM elements (beginner-friendly: clear names) =====
var input = document.getElementById("itemInput");
var addBtn = document.getElementById("addBtn");
var list  = document.getElementById("shoppingList");

// ===== Wire event listeners using the lesson's syntax =====
// element.addEventListener(eventType, handlerFunction)  ← lesson format
addBtn.addEventListener("click", handleAddClick);
input.addEventListener("keydown", handleEnterToAdd); // small UX boost

// ===== Handlers =====
function handleEnterToAdd(event) {
  if (event.key === "Enter") {
    handleAddClick();
  }
}

function handleAddClick() {
  var text = input.value.trim();
  if (text === "") {
    return; // do nothing on empty input
  }

  var li = createListItem(text);
  list.appendChild(li);
  input.value = "";
  input.focus();
}

// Create a <li> with span + Edit + Remove
function createListItem(text) {
  var li = document.createElement("li");

  // Keep span as let so we can update its text later
  let span = document.createElement("span");
  span.textContent = text;

  var editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "edit";
  editBtn.textContent = "Edit";

  var removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove";
  removeBtn.textContent = "Remove";

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(removeBtn);

  // Attach handlers following the lesson pattern (no arrows)
  editBtn.addEventListener("click", function handleEditClick() {
    // If currently "Edit", swap span → input and switch to "Save"
    if (editBtn.textContent === "Edit") {
      var editInput = document.createElement("input");
      editInput.type = "text";
      editInput.value = span.textContent;

      // Replace span with input
      li.replaceChild(editInput, span);
      editBtn.textContent = "Save";
      editInput.focus();

      // Save on Enter inside the edit field (beginner-friendly)
      editInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          saveEdit();
        }
      });
    } else {
      // "Save" → commit change
      saveEdit();
    }

    function saveEdit() {
      var editField = li.querySelector('input[type="text"]');
      var newText = (editField.value || "").trim();

      // Keep old text if user clears input
      if (newText === "") {
        newText = span.textContent;
      }

      span.textContent = newText;
      // Replace input back with span (important: use the same span variable)
      li.replaceChild(span, editField);
      editBtn.textContent = "Edit";
    }
  });

  removeBtn.addEventListener("click", function handleRemoveClick() {
    list.removeChild(li);
  });

  return li;
}

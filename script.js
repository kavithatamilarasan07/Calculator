let sum = "";

  const buttons = document.querySelectorAll("button");
  const result = document.getElementById("result")

  buttons.forEach(function(btn) {
    btn.onclick = function() {
      let value = btn.innerText;

      if (value === "=") {
        sum = eval(sum);
        result.innerText =  sum;
      }
      else if (value === "clear") {
      sum= "";
      result.innerText = " ";
    } 
      else {
        sum = sum + value;
        result.innerText = sum;
      }
    };
  });
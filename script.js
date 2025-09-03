const display = document.getElementById('display');

    function append(value) {
      display.value += value;
    }

    function clearDisplay() {
      display.value = '';
    }

    function del() {
      display.value = display.value.slice(0, -1);
    }

    function calculate() {
      try {
        let expr = display.value
          .replace(/√\(/g, 'Math.sqrt(')
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/log\(/g, 'Math.log10(')
          .replace(/\^/g, '**');

        display.value = eval(expr);
      } catch (e) {
        display.value = 'Error';
      }
    }
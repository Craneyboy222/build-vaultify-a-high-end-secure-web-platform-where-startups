/* JavaScript */
function showAlert(message) {
  alert(message);
}

document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('.button');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      showAlert('Button clicked!');
    });
  });
});

function logError(error) {
  console.error('Error:', error);
}

window.onerror = function(message, source, lineno, colno, error) {
  logError({ message, source, lineno, colno, error });
};

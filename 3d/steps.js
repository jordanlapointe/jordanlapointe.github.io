// Keep each step's number checkbox and its "done" checkbox in step.
document.querySelectorAll('.step').forEach(function (step) {
  var head = step.querySelector('.step-check input');
  var done = step.querySelector('.done input');
  if (!head || !done) return;
  head.addEventListener('change', function () { done.checked = head.checked; });
  done.addEventListener('change', function () {
    head.checked = done.checked;
    if (done.checked) step.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
});

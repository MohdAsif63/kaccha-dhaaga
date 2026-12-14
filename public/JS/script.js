(function () {
  'use strict'


  var forms = document.querySelectorAll('.needs-validation')

  Array.prototype.slice.call(forms)
    .forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }

        form.classList.add('was-validated')
      }, false)
    })
})()



window.addEventListener("pageshow", (e) => {
  const nav = performance.getEntriesByType("navigation")[0];
  if (e.persisted || (nav && nav.type === "back_forward")) {
    location.reload();
  }
});


    document.getElementById('productImage').addEventListener('change', function() {
        if (this.files.length > 5) {
            alert("Aap maximum 5 images hi select kar sakte hain!");
            this.value = ""; 
        }
    });



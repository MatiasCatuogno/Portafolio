const expresiones = {
 nombre: /^[a-zA-ZÀ-ÿ\s]{1,30}$/, 
 asunto: /^[a-zA-ZÀ-ÿ\s]{1,20}$/, 
 email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/, 
 mensaje: /^[\s\S]{4,500}$/, 
};

const campos = {
 nombre: false,
 email: false,
 asunto: false,
 mensaje: false,
};

const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const inputAsunto = document.getElementById("asunto");
const inputMensaje = document.getElementById("mensaje");

const formulario = document.getElementById("form");
const submitBtn = document.querySelector(".btn-submit");

function actualizarBoton() {
 const valido = campos.nombre && campos.email && campos.asunto && campos.mensaje;

 if (submitBtn) {
  submitBtn.disabled = !valido;
  submitBtn.setAttribute("aria-disabled", String(!valido));
 }
}

function validarCampo(expresion, input, campo) {
 const parent = input.closest(".form-group");
 const errorP = parent ? parent.querySelector(".form-error") : null;

 if (expresion.test(input.value.trim())) {
  if (errorP) errorP.classList.remove("show");
  input.removeAttribute("aria-invalid");

  campos[campo] = true;
 } else {
  if (errorP) errorP.classList.add("show");
  input.setAttribute("aria-invalid", "true");

  campos[campo] = false;
 }

 actualizarBoton();
}

if (inputNombre) {
 inputNombre.addEventListener("input", (e) => validarCampo(expresiones.nombre, e.target, "nombre"));
 inputNombre.addEventListener("blur", (e) => validarCampo(expresiones.nombre, e.target, "nombre"));
}
if (inputEmail) {
 inputEmail.addEventListener("input", (e) => validarCampo(expresiones.email, e.target, "email"));
 inputEmail.addEventListener("blur", (e) => validarCampo(expresiones.email, e.target, "email"));
}
if (inputAsunto) {
 inputAsunto.addEventListener("input", (e) => validarCampo(expresiones.asunto, e.target, "asunto"));
 inputAsunto.addEventListener("blur", (e) => validarCampo(expresiones.asunto, e.target, "asunto"));
}
if (inputMensaje) {
 inputMensaje.addEventListener("input", (e) => validarCampo(expresiones.mensaje, e.target, "mensaje"));
 inputMensaje.addEventListener("blur", (e) => validarCampo(expresiones.mensaje, e.target, "mensaje"));
}

if (submitBtn) {
 submitBtn.disabled = true;
 submitBtn.setAttribute("aria-disabled", "true");
}

formulario.addEventListener("submit", async function (event) {
 event.preventDefault();

 const allOk = campos.nombre && campos.email && campos.asunto && campos.mensaje;

 if (!allOk) {
  [inputNombre, inputEmail, inputAsunto, inputMensaje].forEach((input) => {
   if (!input) return;

   const parent = input.closest(".form-group");
   const errorP = parent ? parent.querySelector(".form-error") : null;

   if (errorP && !expresiones[input.id === "email" ? "email" : input.id].test(input.value.trim())) {
    errorP.classList.add("show");
    input.setAttribute("aria-invalid", "true");
   }
  });

  actualizarBoton();
  return;
 }

 const formData = new FormData(this);

 try {
  const resp = await fetch("./enviar.php", { method: "POST", body: formData });

  if (!resp.ok) {
   throw new Error(`El servidor respondió con estado ${resp.status}`);
  }

  const contentType = resp.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
   throw new Error("La respuesta del servidor no contiene JSON");
  }

  const result = await resp.json();

  if (result.status === "success") {
   const successP = document.getElementById("form-msj-correcto");

   if (successP) {
    successP.classList.add("show");
   }

   this.reset();

   Object.keys(campos).forEach(k => campos[k] = false);

   document.querySelectorAll(".form-error").forEach(p => p.classList.remove("show"));
   [inputNombre, inputEmail, inputAsunto, inputMensaje].forEach(input => {
    if (input) input.removeAttribute("aria-invalid");
   });

   actualizarBoton();

   setTimeout(() => { if (successP) successP.classList.remove("show"); }, 5000);
  } else {
   alert("Error: " + (result.message || "No se pudo enviar"));
  }
 } catch (err) {
  console.error("Error", err);
  alert("Error enviando el formulario. Intente más tarde.");
 }
});
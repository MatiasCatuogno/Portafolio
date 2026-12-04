(function () {
 const html = `© ${new Date().getFullYear()} <span class="copyright">Matías Catuogno</span> · <a rel="noopener" href="https://www.linkedin.com/in/matiascatuogno/">Software Developer</a>`;
 ["copyright", "copyright613"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
 });
})();
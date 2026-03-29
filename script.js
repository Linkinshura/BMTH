function toggle(album) {
  const details = album.querySelector(".details");
  const isOpen = details.style.display === "block";

  // Cerrar todas las demás secciones
  document.querySelectorAll(".details").forEach(d => {
    d.style.display = "none";
  });

  // Alternar la actual
  details.style.display = isOpen ? "none" : "block";
}
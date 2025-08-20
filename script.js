function classificar() {
  const nome = document.getElementById("nome").value.trim();
  const xp = parseInt(document.getElementById("xp").value);
  let nivel = "";

  if (isNaN(xp) || xp < 0) {
    document.getElementById("resultado").innerText = "Xp Inválido!";
    return; // ← Isso aqui é crucial!
  }

  if (xp <= 1000) {
    nivel = "Aprendiz de Ferro";
  } else if (xp > 1001 && xp <= 2000) {
    nivel = "Escudeiro de Bronze";
  } else if (xp >= 2001 && xp <= 5000) {
    nivel = "Cavaleiro de Prata";
  } else if (xp >= 5001 && xp <= 7000) {
    nivel = "Campeao de Ouro";
  } else if (xp >= 7001 && xp <= 8000) {
    nivel = "Guardiao de Platina";
  } else if (xp >= 8001 && xp <= 9000) {
    nivel = "Ascendente Arcano";
  } else if (xp >= 9001 && xp <= 10000) {
    nivel = "Imortal Supremo";
  } else {
    nivel = "Radiante Lendario";
  }

  document.getElementById("resultado").innerText =
    "O Heroi de nome " + nome + " esta no nivel " + nivel;
}

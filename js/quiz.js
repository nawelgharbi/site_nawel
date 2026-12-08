// ===== Quiz : calcul de la note =====

// 1) Les questions et leurs bonnes réponses
//    (a, b ou c = la valeur du bouton radio correct)
var questions = [
  { nom: "q1",  texte: "Que signifie HTML ?",                       bonne: "a", reponse: "HyperText Markup Language" },
  { nom: "q2",  texte: "Quelle balise crée un lien ?",              bonne: "b", reponse: "<a>" },
  { nom: "q3",  texte: "Quelle balise est sémantique ?",            bonne: "c", reponse: "<header>" },
  { nom: "q4",  texte: "Que signifie CSS ?",                        bonne: "a", reponse: "Cascading Style Sheets" },
  { nom: "q5",  texte: "Quelle propriété change la couleur du texte ?", bonne: "c", reponse: "color" },
  { nom: "q6",  texte: "Quel symbole désigne une classe en CSS ?",  bonne: "a", reponse: ". (point)" },
  { nom: "q7",  texte: "Quelle balise permet d'écrire du JavaScript ?", bonne: "a", reponse: "<script>" },
  { nom: "q8",  texte: "Quel mot-clé déclare une variable ?",       bonne: "a", reponse: "var ou let" },
  { nom: "q9",  texte: "Quelle balise crée un tableau ?",           bonne: "c", reponse: "<table>" },
  { nom: "q10", texte: "Quelle balise affiche une image ?",         bonne: "a", reponse: "<img>" }
];

// 2) Quand on clique sur le bouton "Valider"
document.getElementById("valider").addEventListener("click", function () {
  var score = 0;
  var detail = "";

  // On vérifie chaque question
  for (var i = 0; i < questions.length; i++) {
    var q = questions[i];
    var choix = document.querySelector('input[name="' + q.nom + '"]:checked');

    if (choix !== null && choix.value === q.bonne) {
      score = score + 1;
      detail += "<li class='juste'>✔ " + (i + 1) + ". " + q.texte + " → " + escapeHtml(q.reponse) + "</li>";
    } else {
      detail += "<li class='faux'>✘ " + (i + 1) + ". " + q.texte + " → Bonne réponse : " + escapeHtml(q.reponse) + "</li>";
    }
  }

  // 3) On affiche la note et la correction
  var zone = document.getElementById("resultat");
  zone.innerHTML =
    "<div class='note'>Ta note : " + score + " / " + questions.length + "</div>" +
    "<div class='carte'><h3>Correction</h3><ul>" + detail + "</ul></div>";

  // On descend jusqu'au résultat
  zone.scrollIntoView({ behavior: "smooth" });
});

// Petite fonction pour afficher les balises comme <a> sans les interpréter
function escapeHtml(texte) {
  return texte.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

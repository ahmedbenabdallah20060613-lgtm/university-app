import { useState } from "react";
import "./StudentForm.css";

function StudentForm({ onAjouterEtudiant, etudiantAModifier, onModifierEtudiant }) {
  // تهيئة الحالات (States) مع دعم التعبئة المسبقة في حالة التعديل
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");

  // حالة تخزين رسائل الخطأ (Validation)
  const [erreurs, setErreurs] = useState({});

  // دالة التحقق من صحة البيانات قبل الإرسال
  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }
    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }
    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      nouvellesErreurs.email = "Le format de l'email est invalide";
    }
    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    }
    if (!filiere) {
      nouvellesErreurs.filiere = "Veuillez choisir une filière";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  // دالة معالجة إرسال النموذج
  function handleSubmit(e) {
    e.preventDefault();

    // إيقاف العملية إذا وجدت أخطاء
    if (!validerFormulaire()) {
      return;
    }

    const nouvelEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      filiere,
      anneeEtude,
      groupe,
      ville,
      image,
    };

    if (etudiantAModifier) {
      // وضع التعديل
      onModifierEtudiant({
        ...etudiantAModifier,
        ...nouvelEtudiant,
      });
    } else {
      // وضع الإضافة
      onAjouterEtudiant(nouvelEtudiant);
    }

    // تفريغ الحقول بعد الإضافة الناجحة
    setNom("");
    setPrenom("");
    setEmail("");
    setTelephone("");
    setFiliere("");
    setAnneeEtude("");
    setGroupe("");
    setVille("");
    setImage("");
    setErreurs({});
  }

  return (
    <form onSubmit={handleSubmit} className="student-form" noValidate>
      <h2>{etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h2>

      <div className="form-group">
        <label htmlFor="nom">Nom :</label>
        <input
          type="text"
          id="nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Saisir le nom"
        />
        {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="prenom">Prénom :</label>
        <input
          type="text"
          id="prenom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          placeholder="Saisir le prénom"
        />
        {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="exemple@email.com"
        />
        {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="telephone">Téléphone :</label>
        <input
          type="tel"
          id="telephone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          placeholder="Numéro de téléphone"
        />
        {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="filiere">Filière :</label>
        <select
          id="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
        >
          <option value="">Choisir une filière</option>
          <option value="GLSI">GLSI</option>
          <option value="DSI">DSI</option>
          <option value="RSI">RSI</option>
        </select>
        {erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="anneeEtude">Année d'étude :</label>
        <input
          type="text"
          id="anneeEtude"
          value={anneeEtude}
          onChange={(e) => setAnneeEtude(e.target.value)}
          placeholder="Ex: 2ème année"
        />
      </div>

      <div className="form-group">
        <label htmlFor="groupe">Groupe :</label>
        <input
          type="text"
          id="groupe"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
          placeholder="Ex: GLSI 2"
        />
      </div>

      <div className="form-group">
        <label htmlFor="ville">Ville :</label>
        <input
          type="text"
          id="ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          placeholder="Ex: Mahdia"
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Image :</label>
        <input
          type="file"
          id="image"
          accept="image/*"
          onChange={(e) => {
            const fichier = e.target.files[0];
            if (fichier) {
              setImage(URL.createObjectURL(fichier));
            }
          }}
        />
      </div>

      <button type="submit" className="btn-submit">
        {etudiantAModifier ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
}

export default StudentForm;
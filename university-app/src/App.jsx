import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import myPhoto from './assets/moi.jpg';

function App() {
  // 1. قائمة الطلاب (State)
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      nomComplet: "Ahmed Ben Abdallah",
      email: "ahmedbenabdallah20060613@gmail.com",
      telephone: "+216 25180041",
      filiere: "Génie Logiciel et Systèmes d'informatique",
      groupe: "GLSI2",
      ville: "Mahdia",
      anneeEtude: "2ème année",
      image: myPhoto,
    },
    {
      id: 2,
      nomComplet: "Slim Boubaker",
      email: "slim.boubaker@gmail.com",
      telephone: "+216 99 999 999",
      filiere: "Génie Logiciel et Systèmes d'informatique",
      groupe: "GLSI2",
      ville: "Mahdia",
      anneeEtude: "2ème année",
      image: myPhoto,
    },
    {
      id: 3,
      nomComplet: "Sarra Trabelsi",
      email: "sarra.trabelsi@gmail.com",
      telephone: "+216 22 345 678",
      filiere: "Génie Logiciel et Systèmes d'informatique",
      groupe: "GLSI1",
      ville: "Sousse",
      anneeEtude: "2ème année",
      image: myPhoto,
    }
  ]);

  // State لحفظ نص البحث
  const [recherche, setRecherche] = useState("");

  // State لحفظ الطالب المحدد للتعديل (null في وضع الإضافة)
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  // State لإظهار أو إخفاء الفورم (اختياري لترتيب الواجهة)
  const [afficherFormulaire, setAfficherFormulaire] = useState(true);

  // إضافة طالب جديد قادم من StudentForm
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
      image: nouvelEtudiant.image || myPhoto,
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  // حذف طالب باستخدام filter
  function supprimerEtudiant(id) {
    setEtudiants(
      (anciensEtudiants) => anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
    if (etudiantAModifier?.id === id) {
      setEtudiantAModifier(null);
    }
  }

  // اختيار طالب للتعديل وفتح الفورم ببياناته
  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  // حفظ التعديلات على الطالب المحدد
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? {
              ...etudiant,
              ...etudiantModifie,
              id: etudiant.id,
              image: etudiantModifie.image || etudiant.image || myPhoto,
            }
          : etudiant
      )
    );
    setEtudiantAModifier(null);
  }

  // تصفية الطلاب حسب الاسم الكامل أو التخصص
  const etudiantsFiltres = etudiants.filter((etudiant) => {
    const terme = recherche.toLowerCase();
    return (
      etudiant.nomComplet.toLowerCase().includes(terme) ||
      etudiant.filiere.toLowerCase().includes(terme)
    );
  });

  return (
    <div className="app-container">
      <Header />
      <Navbar />

      {/* شريط التحكم: إظهار/إخفاء الفورم والبحث */}
      <div
        className="actions"
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          margin: '20px 0',
          flexWrap: 'wrap',
        }}
      >
        <button
          type="button"
          onClick={() => {
            setEtudiantAModifier(null);
            setAfficherFormulaire((prev) => !prev);
          }}
        >
          {afficherFormulaire ? "Masquer le formulaire" : "+ Ajouter un étudiant"}
        </button>

        <input
          type="text"
          placeholder="Rechercher par nom ou filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            width: '260px',
          }}
        />
      </div>

      {/* نموذج الإضافة والتعديل */}
      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      {/* عرض الطلاب المصفين */}
      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default App;
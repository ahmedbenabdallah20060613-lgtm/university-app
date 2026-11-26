import { useState } from 'react';

function StudentCard({ etudiant, onSupprimer, onModifier }) {
  // حالة إظهار أو إخفاء البريد والهاتف (الافتراضي مخفي false)
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  // استخراج البيانات من كائن الطالب
  const {
    id,
    nomComplet,
    email,
    telephone,
    filiere,
    anneeEtude,
    groupe,
    ville,
    image,
  } = etudiant;

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div
      className="student-card"
      style={{
        border: '1px solid #ccc',
        padding: '20px',
        margin: '15px',
        borderRadius: '10px',
        width: '300px',
        textAlign: 'center',
      }}
    >
      <img
        src={image}
        alt={nomComplet}
        style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          objectFit: 'cover',
        }}
      />
      <h3>Fiche étudiant</h3>
      <p><strong>Nom & Prénom:</strong> {nomComplet}</p>
      <p><strong>Filière:</strong> {filiere}</p>
      <p><strong>Année:</strong> {anneeEtude}</p>
      <p><strong>Groupe:</strong> {groupe}</p>
      <p><strong>Ville:</strong> {ville}</p>

      {/* عرض البريد والهاتف بشكل شرطي */}
      {coordonneesVisibles && (
        <>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Téléphone:</strong> {telephone}</p>
        </>
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginTop: '10px',
        }}
      >
        <button
          type="button"
          onClick={basculerInformations}
          style={{
            padding: '8px 15px',
            cursor: 'pointer',
            backgroundColor: '#646cff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
          }}
        >
          {coordonneesVisibles
            ? 'Masquer les coordonnées'
            : 'Afficher les coordonnées'}
        </button>

        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
          {/* تمرير كائن الطالب كاملاً لفتح الفورم ببياناته */}
          <button
            type="button"
            onClick={() => onModifier(etudiant)}
            style={{
              padding: '6px 12px',
              cursor: 'pointer',
              backgroundColor: '#f39c12',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
            }}
          >
            Modifier
          </button>

          {/* حذف الطالب عبر id */}
          <button
            type="button"
            onClick={() => onSupprimer(id)}
            style={{
              padding: '6px 12px',
              cursor: 'pointer',
              backgroundColor: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
            }}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
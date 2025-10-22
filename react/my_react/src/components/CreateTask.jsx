import { useEffect, useState } from "react";
import { FontAwesomeIcon as FontAwesome } from '@fortawesome/react-fontawesome'
import { faFacebook } from '@fortawesome/free-brands-svg-icons'

function CreateTask() {
  const [text, setText] = useState("");
  const [taches, setTaches] = useState(
    JSON.parse(localStorage.getItem("taches")) || []
  );

  //   Mis à jour du rendu (LocalStorage)
  useEffect(() => {
    localStorage.setItem("taches", JSON.stringify(taches));
  }, [taches]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() == "") return;

    if (
      taches.some(
        (tache) => tache.text.toLowerCase() == text.toLocaleLowerCase()
      )
    ) {
      alert("La tache existe déjà !");
      return;
    }

    // Création d'une nouvelle tache
    const nouvelle_tache = {
      id: Date.now(),
      text: text,
    };

    setTaches([...taches, nouvelle_tache]); // Mis à jour de liste des taches
  };

  return (
    <div className="w-80 p-3 bg-white rounded-lg flex flex-col gap-3">
      <h1 className="text-blue-600 text-2xl font-medium text-center">
        Ajouter une tache
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="p-1 bg-gray-50 rounded-md border border-gray-300 outline-none"
          placeholder="Ecrivez..."
        />
        <input
          type="submit"
          className="py-1 px-3 bg-blue-500 text-white font-medium rounded-2xl"
          value={"Créer"}
        />
      </form>
      <div>
      <FontAwesome icon={faFacebook}></FontAwesome>
      </div>
    </div>
  );
}

export default CreateTask;

import { Link } from 'react-router-dom'
import HeardAcceuil from '../Component/HeardAcceuil'
import Footer from '../Component/Footer'


function Connexion() {
    return(
        <div className="border-2 border-slate-700 rounded-3xl mx-auto p-5">
           
            <HeardAcceuil></HeardAcceuil>
            <main>
       <div className="text-center bg-gradient-to-br from-gray-100 to-gray-300 rounded-3xl p-10 max-w-full mx-auto my-10 shadow-lg">
    <h2 className="font-bold text-3xl mb-8">SE CONNECTER</h2>
    <div> <p className="text-sm font-bold mb-8">ACCÉDER FACILEMENT À VOTRE ESPACE PERSONNEL<br/>
    POUR GÉRER VOS FRAITS EN TOUTE SÉCURITÉ</p>
    </div>
    <form>
     <div className="w-2/5 lg:w-3/5 md:w-4/5 mx-auto">
       <div className="connexion mb-4">
        <label for="email" className="block text-left text-sm my-2 text-gray-800">EMAIL :</label>
          <input type="email" id="email" placeholder="trass1234@gmail.com" required className="w-full p-3 rounded-xl border-none bg-gray-200 text-base text-gray-600" />
      </div >
      <div className="connexion mb-4">
        <label for="password" className="block text-left text-sm my-2 text-gray-800">MOT DE PASSE :</label>
          <input type="password" id="password" placeholder="trass1234" required className="w-full p-3 rounded-xl border-none bg-gray-200 text-base text-gray-600" />
      </div>
      <div className="connexion mb-4">
          <label className="block text-left text-sm my-2 text-gray-800">TYPE DE COMPTE :</label>
              <select name="type-compte" id="type-compte" required className="w-full p-3 rounded-xl border-none bg-gray-200 text-base text-gray-600">
                        <option value="productrice">Productrice</option>
                        <option value="acheteur">Acheteur</option>
                        <option value="transporteur">Transporteur</option>
                        <option value="transporteur">Institution</option>
              </select>
        </div>
       <div className="connexion flex gap-5  justify-center">
       <Link to="/inscription" className="bg-green-600 text-white px-10 py-3 border-none rounded-3xl text-base font-semibold cursor-pointer transition-all duration-300 hover:bg-green-700 hover:-translate-y-1">S'inscrire</Link>
        <button type="submit" className="bg-green-600 text-white px-10 py-3 border-none rounded-3xl text-base font-semibold cursor-pointer transition-all duration-300 hover:bg-green-700 hover:-translate-y-1">✔ Se connecter</button>
    </div>
       
     </div>
      </form>
  </div>
    </main>
         <Footer></Footer>
           
        </div>
    )
}
export default Connexion;
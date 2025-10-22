import HeardAcceuil from '../Component/HeardAcceuil'
import Footer from '../Component/Footer'
function Inscription() {
    return(
        <div className="border-2 border-slate-700 rounded-3xl mx-auto p-5">
                <HeardAcceuil></HeardAcceuil>
                <main>
                    <div className="bg-gradient-to-br from-gray-100 to-gray-300 rounded-3xl p-10 max-w-full mx-auto my-10 shadow-lg">
                            <h2 className="text-center text-3xl font-bold mb-8">S'INSCRIRE</h2>
                            <p className="text-center text-base font-bold mb-8">ACCÉDER FACILEMENT À VOTRE ESPACE PERSONNEL<br/>
                                 POUR GÉRER VOS FRAITS EN TOUTE SÉCURITÉ</p>
                     </div>
   
                    <form>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                            <div className="inscription">
                                <label for="nom" className="font-semibold mb-2 block text-base">Nom :</label>
                                    <input type="text" id="nom" placeholder="traore" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2"/>
                            </div>
                            <div className="inscription">
                                <label for="prenom" className="font-semibold mb-2 block text-base">Prenom :</label>
                                    <input type="text" id="prenom" placeholder="Fatoumata" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2"/>
                            </div>
                            <div className="inscription">
                                <label for="email" className="font-semibold mb-2 block text-base">EMAIL :</label>
                                    <input type="email" id="email" placeholder="trass1234@gmail.com" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2"/>
                            </div>
                            <div className="inscription">
                                <label for="tel" className="font-semibold mb-2 block text-base">Telephone:</label>
                                    <input type="text" id="tel" placeholder="622-12-41-12" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2"/>
                            </div>
                            <div className="connexion">
                                <label className="font-semibold mb-2 block text-base">TYPE DE COMPTE :</label>
                                    <select name="type-compte" id="type-compte" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2">
                                        <option value="productrice">Productrice</option>
                                        <option value="acheteur">Acheteur</option>
                                        <option value="transporteur">Transporteur</option>
                                        <option value="institution">Institution</option>
                                    </select>
                            </div>
                            <div className="inscription">
                                <label for="password" className="font-semibold mb-2 block text-base">MOT DE PASSE :</label>
                                    <input type="password" id="password" placeholder="trass1234" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2" />
                            </div>
                            <div className="inscription">
                                <label for="confirm-password" className="font-semibold mb-2 block text-base">Confirmer mot de passe :</label>
                                    <input type="password" id="confirm-password" placeholder="trass1234" required className="w-4/5 p-3 rounded-xl border-none bg-gray-200 text-base mb-2" />
                            </div>
                                {/* <!-- Le bouton en dehors des colonnes --> */}
                            <button type="submit" className="col-span-1 md:col-span-2 bg-green-600 text-white text-xl font-bold border-none rounded-2xl py-4 mx-auto cursor-pointer flex items-center justify-center gap-3 w-2/5 hover:bg-green-700 transition-colors duration-300">✔ Se connecter</button>
                        </div>
                    </form>
                </main>
                 <Footer></Footer> 
        </div>
    )
}
export default Inscription;
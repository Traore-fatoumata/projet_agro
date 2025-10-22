import fondImage from '../assets/images/fond.png'
import Footer from '../Component/Footer'

import HeardAcceuil from '../Component/HeardAcceuil'

function Acceuil() {
    return(
        <div className="border-2 border-slate-700 rounded-3xl mx-auto p-5">
           <HeardAcceuil></HeardAcceuil>
            <main>
    
        <section className="relative h-screen w-full flex items-end bg-cover bg-center bg-no-repeat" style={{backgroundImage: `url(${fondImage})`}}>
            <div className="relative z-10 text-white p-8 ">
                <h1 className="text-5xl font-bold mb-4">DE LA TERRE A VOTRE TABLE</h1>
                <p className="text-3xl font-bold mb-8">Achetez  frais, Vendez mieux. <br/> Cultiver des liens , Recolter du succes</p>
                <div className="flex gap-6 justify-end ">
                    <button className="px-12 py-5 border-none rounded-3xl text-lg font-semibold transition-all duration-300 inline-block bg-green-600 text-white hover:-translate-y-1" onClick={() => console.log('Découvrir produits')}>Découvrir nos produits</button>
                    <button className="px-12 py-5 border-none rounded-3xl text-lg font-semibold transition-all duration-300 inline-block bg-transparent text-white border-4 border-white hover:bg-white hover:bg-opacity-20" onClick={() => console.log('Savoir plus')}>Savoir plus</button>
                </div>
            </div>
        </section>

        <section id="categories" className="py-20 px-12 bg-white">
            <h2 className="text-center text-4xl mb-16 text-slate-700 font-bold">NOS CATÉGORIES</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 text-center transition-all duration-300 hover:shadow-lg">
                    <div className="text-3xl font-bold text-slate-700 mb-8">FRUITS</div>
                    <button className="bg-green-500 text-white px-10 py-4 border-none rounded-3xl text-lg font-semibold transition-all duration-300 cursor-pointer hover:bg-green-600 hover:scale-105">Voir les produits</button>
                </div>
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 text-center transition-all duration-300 hover:shadow-lg">
                    <div className="text-3xl font-bold text-slate-700 mb-8">LÉGUMES</div>
                    <button className="bg-green-500 text-white px-10 py-4 border-none rounded-3xl text-lg font-semibold transition-all duration-300 cursor-pointer hover:bg-green-600 hover:scale-105">Voir les produits</button>
                </div>
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 text-center transition-all duration-300 hover:shadow-lg">
                    <div className="text-3xl font-bold text-slate-700 mb-8">ARTISANTS</div>
                    <button className="bg-green-500 text-white px-10 py-4 border-none rounded-3xl text-lg font-semibold transition-all duration-300 cursor-pointer hover:bg-green-600 hover:scale-105">Voir les produits</button>
                </div>
            </div>
        </section>

       {/* <!-- PAGE ESPACES --> */}
        <section className="py-20 px-12 bg-gray-50 min-h-screen">
            <h2 className="text-center text-4xl mb-16 text-slate-700 font-bold">Choisissez votre espace</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 transition-all duration-300 hover:shadow-lg">
                    <div className="rounded-2xl text-center">
                        <div className="text-6xl mb-6">👩‍🌾</div>
                        <div className="text-3xl font-bold text-slate-700">Productrice</div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">Vendez vos produits agricoles directement aux consommateurs. Gérez votre stock et suivez vos ventes.</p>
                    <a href="connexion.html" className="bg-green-500 text-white px-12 py-4 mx-auto border-none rounded-3xl text-lg font-semibold transition-all duration-300 block w-1/2 text-center no-underline hover:bg-green-600">Productrice</a>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 transition-all duration-300 hover:shadow-lg">
                    <div className="rounded-2xl text-center">
                        <div className="text-6xl mb-6">🛒</div>
                        <div className="text-3xl font-bold text-slate-700">Acheteur</div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">Achetez des produits frais directement auprès des productrices locales. Livraison ou retrait.</p>
                    <a href="connexion.html" className="bg-green-500 text-white px-12 py-4 mx-auto border-none rounded-3xl text-lg font-semibold transition-all duration-300 block w-1/2 text-center no-underline hover:bg-green-600">Acheteur</a>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 transition-all duration-300 hover:shadow-lg">
                    <div className="rounded-2xl text-center">
                        <div className="text-6xl mb-6">🚚</div>
                        <div className="text-3xl font-bold text-slate-700">Transporteur</div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">Rejoignez notre réseau de livraison et gagnez des revenus en livrant des produits agricoles.</p>
                    <a href="connexion.html" className="bg-green-500 text-white px-12 py-4 mx-auto border-none rounded-3xl text-lg font-semibold transition-all duration-300 block w-1/2 text-center no-underline hover:bg-green-600">Transprteur</a>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-2xl p-12 transition-all duration-300 hover:shadow-lg">
                    <div className="rounded-2xl text-center">
                        <div className="text-6xl mb-6">🏢</div>
                        <div className="text-3xl font-bold text-slate-700">Institution</div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-8 text-lg">Accédez aux données analytiques et suivez l'impact social et économique de la plateforme.</p>
                    <a href="connexion.html" className="bg-green-500 text-white px-12 py-4 mx-auto border-none rounded-3xl text-lg font-semibold transition-all duration-300 block w-1/2 text-center no-underline hover:bg-green-600">Institution</a>
                </div>
            </div>
        </section>

        <section className="py-20 px-12 bg-white">
            <h2 className="text-center text-4xl mb-16 text-slate-700 font-bold">Nos fonctionnalités</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                <div className="bg-gray-50 p-10 rounded-2xl text-center">
                    <div className="text-5xl mb-6">💳</div>
                    <div className="text-2xl font-bold text-slate-700 mb-4">Paiement sécurisé</div>
                    <p className="text-gray-600 leading-relaxed">Mobile Money et paiement cash acceptés</p>
                </div>
                <div className="bg-gray-50 p-10 rounded-2xl text-center">
                    <div className="text-5xl mb-6">📱</div>
                    <div className="text-2xl font-bold text-slate-700 mb-4">Application mobile</div>
                    <p className="text-gray-600 leading-relaxed">Accès depuis n'importe où, n'importe quand</p>
                </div>
                <div className="bg-gray-50 p-10 rounded-2xl text-center">
                    <div className="text-5xl mb-6">📊</div>
                    <div className="text-2xl font-bold text-slate-700 mb-4">Suivi en temps réel</div>
                    <p className="text-gray-600 leading-relaxed">Suivez vos commandes et livraisons</p>
                </div>
                <div className="bg-gray-50 p-10 rounded-2xl text-center">
                    <div className="text-5xl mb-6">⭐</div>
                    <div className="text-2xl font-bold text-slate-700 mb-4">Système d'avis</div>
                    <p className="text-gray-600 leading-relaxed">Notez et commentez les produits</p>
                </div>
            </div>
        </section>
        </main>
         <Footer></Footer>
           
        </div>
    )
}
export default Acceuil;
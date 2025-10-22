import logo from '../assets/images/LOGO_eAgro.png';

function HeardAcceuil() {
    return(
        <div>
            <header className="bg-white px-12 py-6 shadow-lg sticky top-0 z-50 flex justify-between items-center h-10">
            <img src={logo} alt="logo" className="w-20"/>  
            <a href="connexion.html" className="bg-green-600 text-white px-10 py-3 border-none rounded-3xl text-base font-semibold cursor-pointer transition-all duration-300 hover:bg-green-700 hover:-translate-y-1">se connecter</a>
    </header>
        </div>
    )
}
export default HeardAcceuil;
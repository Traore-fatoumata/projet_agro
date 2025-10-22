import logo from '../assets/images/LOGO_eAgro.png';
import { FontAwesomeIcon as FontAwesome } from '@fortawesome/react-fontawesome'
import { faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faInstagram } from '@fortawesome/free-brands-svg-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Footer() {
    return(
        
           <footer class="bg-blue-50 text-black text-center p-8 grid rounded-3xl gap-1 items-center justify-center  ">
                <div class="col">
                        <div class="logo">
                            <img src={logo} alt="logo" class="w-20 m-auto"></img>          
                        </div>
                        <div class="leaf"></div>
                        <p>Votre marketplace pour produits agricoles locaux.<br/>
                        Qualité, fraîcheur et circuits courts.</p>
                </div>
                <div class="col">
                        <h3 class="text-lg font-bold mb-2">NOS CONTACTS</h3>
                        <p>6544332234<br/>
                        E-mail : trass1234@gmail.com<br/>
                        WhatsApp : 654321234</p>
                </div>
                <div class="col">
                        <h3 class="text-lg font-bold mb-2">NOS PARTENAIRES</h3>
                        <p>Ministère des agricultures<br/>
                        Les Logistiques de transport<br/>
                        Les ONG</p>
                </div>
                <div class="col">
                        <h3 class="text-lg font-bold mb-2">SITE WEB</h3>
                       <FontAwesome icon={faFacebook}></FontAwesome>
                        <FontAwesome icon={faTwitter}></FontAwesome>
                        <FontAwesome icon={faInstagram}></FontAwesome>
                        <FontAwesome icon={faLinkedin}></FontAwesome>


                </div>
            </footer>
        
    )
}
export default Footer;

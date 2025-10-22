import vscode from '../assets/images/vscode.jpeg'
import js from '../assets/images/JAVASCRIPT.png'
import html from '../assets/images/HTML.png'
import css from '../assets/images/CSS.png'
import git from '../assets/images/git.png'
import react from '../assets/images/REACT.png'

function GgrandeGalerie(){
    return(
        <div className="bg-white p-10 m-auto  rounded-4xl text-center  flex gap-5 flex-col items-center shadow-2xl" >
            <h1 className="font-bold text-3xl">Ma Galerie Photo</h1>
            {/* ma gale */}
            <div className=" gap-5 grid  md:grid-cols-1  lg:grid-cols-3 grid-rows-2">
            <div className="items-center flex flex-col gap-5">
                <img src={vscode} alt="" />
                <p>vscode</p>
            </div>
            <div className="items-center flex flex-col gap-5">
                <img src={git} alt="" />
                <p>Github</p>
            </div>
            <div className="items-center flex flex-col gap-5">
                <img src={html} alt="" />
                <p>html</p>
            </div>
            <div className="items-center flex flex-col gap-5">
                <img src={css} alt="" />
                <p>CSS</p>
            </div>
            <div className="items-center flex flex-col gap-5">
                <img src={js} alt="" />
                <p>Java script</p>
            </div>

            <div className="items-center flex flex-col gap-5">
                <img src={react} alt="" />
                <p>React</p>
            </div></div>
        </div>
    )
}
export default GgrandeGalerie
import photo from '../assets/images/vscode.jpeg'


function Carte({ nom_complet }) {
    return (

        <div className="bg-white p-5 m-auto  rounded-4xl text-center  flex gap-5 flex-col items-center">
            <img src={photo} className=" rounded-full border-solid- border-bl-500 border-3" alt="image" />
            <h1 className="font-bold text-6xl">{nom_complet}</h1>
            <p className="text-2xl text-blue-500">Devellopement Web</p>
            <p>Passionnée par la creation des site web <br /> beaux et fonctionnels. J'aime apprendre <br /> et partager mes connaissances.</p>
            <div className=" flex gap-3 justify-center ">
                <button className=" text-white  rounded-full p-4 w-40 bg-blue-600">linkedin</button>
                <button className=" text-white  rounded-full p-4 w-40 bg-blue-600">Github</button>

            </div>
        </div>
    )
}
export default Carte
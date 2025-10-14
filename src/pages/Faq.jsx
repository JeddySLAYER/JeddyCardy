import { useState } from "react";

function Faq(){
    const [activeIndex, setActiveIndex] = useState(null);

    const questions = [
        {
            question: "Quel est le but du jeu ?",
            answer:
            "Le but est simple : cliquer sur chaque carte sans jamais sélectionner deux fois la même. Chaque clic correct augmente ton score, mais une erreur termine la partie."
        },
        {
            question: "Comment le score est-il calculé ?",
            answer:
            "Ton score correspond au nombre de cartes uniques que tu as sélectionnées sans te tromper. Plus tu vas loin sans répéter, plus ton score grimpe."
        },
        {
            question: "Qu’est-ce que le meilleur score (Best Score) ?",
            answer:
            "Le meilleur score est le record le plus élevé que tu as atteint depuis que tu joues. Il est enregistré automatiquement dans ton navigateur, même après avoir fermé le jeu."
        },
        {
            question: "Comment recommencer une partie ?",
            answer:
            "Après avoir perdu, tu peux relancer une partie en cliquant sur le bouton 'Restart'. Cela réinitialise ton score tout en gardant ton meilleur score intact."
        },
        {
            question: "Les cartes sont-elles toujours les mêmes ?",
            answer:
            "Non, à chaque tour les cartes sont mélangées aléatoirement pour te forcer à faire travailler ta mémoire. Aucune partie ne se ressemble vraiment."
        },
        {
            question: "Y a-t-il un niveau de difficulté ?",
            answer:
            "Pour le moment, le jeu utilise un nombre fixe de cartes, mais de futures versions pourraient introduire plusieurs niveaux de difficulté selon le nombre d’images à mémoriser."
        },
        {
            question: "Le jeu fonctionne-t-il sans connexion internet ?",
            answer:
            "Oui, une fois chargé, le jeu fonctionne localement dans ton navigateur. Aucune donnée n’est envoyée vers un serveur."
        }
    ];

    const toggleQuestion = (index) => {
        if (activeIndex === index) {
        setActiveIndex(null);
        } else {
        setActiveIndex(index);
        }
    };

    return(
        <>
            <div className="flex-1 place-self-center w-1/2 space-y-5 mt-5 mb-10">
                {questions.map((item, index) => (
                    <div
                        key={index}
                        className="border rounded-2xl p-4 bg-cyan-400 cursor-pointer"
                        onClick={() => toggleQuestion(index)}
                    >
                        <h3 className="text-lg font-semibold">
                            {item.question}
                        </h3>

                        {activeIndex === index && (
                            <p className="mt-2 text-gray-700 transition-all duration-300">
                            {item.answer}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </>
    )
}

export default Faq
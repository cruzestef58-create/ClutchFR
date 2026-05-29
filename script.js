const champions = [
    {
        "name": "Aatrox",
        "role": "top",
        "description": "Épée des Darkin",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Aatrox.png"
    },
    {
        "name": "Ahri",
        "role": "mid",
        "description": "Renarde à neuf queues",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ahri.png"
    },
    {
        "name": "Akali",
        "role": "mid",
        "description": "Assassine rebelle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Akali.png"
    },
    {
        "name": "Akshan",
        "role": "adc",
        "description": "Sentinelle rebelle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Akshan.png"
    },
    {
        "name": "Alistar",
        "role": "top",
        "description": "Minotaure",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Alistar.png"
    },
    {
        "name": "Ambessa",
        "role": "top",
        "description": "Matriarche de guerre",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ambessa.png"
    },
    {
        "name": "Amumu",
        "role": "top",
        "description": "Momie mélancolique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Amumu.png"
    },
    {
        "name": "Anivia",
        "role": "mid",
        "description": "Cryophénix",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Anivia.png"
    },
    {
        "name": "Annie",
        "role": "mid",
        "description": "Enfant des ténèbres",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Annie.png"
    },
    {
        "name": "Aphelios",
        "role": "adc",
        "description": "Arme des Lunaris",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Aphelios.png"
    },
    {
        "name": "Ashe",
        "role": "adc",
        "description": "Archère de givre",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ashe.png"
    },
    {
        "name": "Aurelion Sol",
        "role": "mid",
        "description": "Forgeur d'étoiles",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/AurelionSol.png"
    },
    {
        "name": "Aurora",
        "role": "mid",
        "description": "Sorcière d'entre les mondes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Aurora.png"
    },
    {
        "name": "Azir",
        "role": "mid",
        "description": "Empereur des sables",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Azir.png"
    },
    {
        "name": "Bard",
        "role": "support",
        "description": "Gardien errant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Bard.png"
    },
    {
        "name": "Bel'Veth",
        "role": "top",
        "description": "Impératrice du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Belveth.png"
    },
    {
        "name": "Blitzcrank",
        "role": "top",
        "description": "Golem de vapeur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Blitzcrank.png"
    },
    {
        "name": "Brand",
        "role": "mid",
        "description": "Vengeur flamboyant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Brand.png"
    },
    {
        "name": "Braum",
        "role": "top",
        "description": "Cœur de Freljord",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Braum.png"
    },
    {
        "name": "Briar",
        "role": "top",
        "description": "Faim insatiable",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Briar.png"
    },
    {
        "name": "Caitlyn",
        "role": "adc",
        "description": "Shérif de Piltover",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Caitlyn.png"
    },
    {
        "name": "Camille",
        "role": "top",
        "description": "Ombre d'acier",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Camille.png"
    },
    {
        "name": "Cassiopeia",
        "role": "mid",
        "description": "Étreinte du serpent",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Cassiopeia.png"
    },
    {
        "name": "Cho'Gath",
        "role": "top",
        "description": "Terreur noire",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Chogath.png"
    },
    {
        "name": "Corki",
        "role": "adc",
        "description": "Artilleur téméraire",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Corki.png"
    },
    {
        "name": "Darius",
        "role": "top",
        "description": "Main de Noxus",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Darius.png"
    },
    {
        "name": "Diana",
        "role": "top",
        "description": "Mépris de la lune",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Diana.png"
    },
    {
        "name": "Dr. Mundo",
        "role": "top",
        "description": "Dément de Zaun",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/DrMundo.png"
    },
    {
        "name": "Draven",
        "role": "adc",
        "description": "Glorieux exécuteur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Draven.png"
    },
    {
        "name": "Ekko",
        "role": "mid",
        "description": "Fractureur du temps",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ekko.png"
    },
    {
        "name": "Elise",
        "role": "mid",
        "description": "Reine araignée",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Elise.png"
    },
    {
        "name": "Evelynn",
        "role": "mid",
        "description": "Démon sadique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Evelynn.png"
    },
    {
        "name": "Ezreal",
        "role": "adc",
        "description": "Explorateur prodigue",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ezreal.png"
    },
    {
        "name": "Fiddlesticks",
        "role": "mid",
        "description": "Effroi nocturne",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Fiddlesticks.png"
    },
    {
        "name": "Fiora",
        "role": "top",
        "description": "Sublime bretteuse",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Fiora.png"
    },
    {
        "name": "Fizz",
        "role": "mid",
        "description": "Filou des mers",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Fizz.png"
    },
    {
        "name": "Galio",
        "role": "top",
        "description": "Colosse",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Galio.png"
    },
    {
        "name": "Gangplank",
        "role": "top",
        "description": "Fléau des mers",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Gangplank.png"
    },
    {
        "name": "Garen",
        "role": "top",
        "description": "Force de Demacia",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Garen.png"
    },
    {
        "name": "Gnar",
        "role": "top",
        "description": "Chaînon manquant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Gnar.png"
    },
    {
        "name": "Gragas",
        "role": "top",
        "description": "Agitateur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Gragas.png"
    },
    {
        "name": "Graves",
        "role": "adc",
        "description": "Hors-la-loi",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Graves.png"
    },
    {
        "name": "Gwen",
        "role": "top",
        "description": "Couturière sacrée",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Gwen.png"
    },
    {
        "name": "Hecarim",
        "role": "top",
        "description": "Ombre de la guerre",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Hecarim.png"
    },
    {
        "name": "Heimerdinger",
        "role": "mid",
        "description": "Inventeur réputé",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Heimerdinger.png"
    },
    {
        "name": "Hwei",
        "role": "mid",
        "description": "Visionnaire",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Hwei.png"
    },
    {
        "name": "Illaoi",
        "role": "top",
        "description": "Prêtresse du kraken",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Illaoi.png"
    },
    {
        "name": "Irelia",
        "role": "top",
        "description": "Danseuse des lames",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Irelia.png"
    },
    {
        "name": "Ivern",
        "role": "support",
        "description": "Aîné de la forêt",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ivern.png"
    },
    {
        "name": "Janna",
        "role": "support",
        "description": "Avatar de l'air",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Janna.png"
    },
    {
        "name": "Jarvan IV",
        "role": "top",
        "description": "Exemple demacien",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/JarvanIV.png"
    },
    {
        "name": "Jax",
        "role": "top",
        "description": "Maître d'armes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Jax.png"
    },
    {
        "name": "Jayce",
        "role": "top",
        "description": "Protecteur du futur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Jayce.png"
    },
    {
        "name": "Jhin",
        "role": "adc",
        "description": "Virtuose",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Jhin.png"
    },
    {
        "name": "Jinx",
        "role": "adc",
        "description": "Gâchette folle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Jinx.png"
    },
    {
        "name": "K'Santé",
        "role": "top",
        "description": "Fierté de Nazumah",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/KSante.png"
    },
    {
        "name": "Kai'Sa",
        "role": "adc",
        "description": "Fille du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kaisa.png"
    },
    {
        "name": "Kalista",
        "role": "adc",
        "description": "Lance de la vengeance",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kalista.png"
    },
    {
        "name": "Karma",
        "role": "mid",
        "description": "Sagesse incarnée",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Karma.png"
    },
    {
        "name": "Karthus",
        "role": "mid",
        "description": "Liche",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Karthus.png"
    },
    {
        "name": "Kassadin",
        "role": "mid",
        "description": "Chasseur du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kassadin.png"
    },
    {
        "name": "Katarina",
        "role": "mid",
        "description": "Lame sinistre",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Katarina.png"
    },
    {
        "name": "Kayle",
        "role": "mid",
        "description": "Vertueuse",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kayle.png"
    },
    {
        "name": "Kayn",
        "role": "top",
        "description": "Faucheur de l'ombre",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kayn.png"
    },
    {
        "name": "Kennen",
        "role": "mid",
        "description": "Cœur de la tempête",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kennen.png"
    },
    {
        "name": "Kha'Zix",
        "role": "mid",
        "description": "Faucheur du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Khazix.png"
    },
    {
        "name": "Kindred",
        "role": "adc",
        "description": "Chasseurs éternels",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kindred.png"
    },
    {
        "name": "Kled",
        "role": "top",
        "description": "Cavalier colérique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Kled.png"
    },
    {
        "name": "Kog'Maw",
        "role": "adc",
        "description": "Gueule des abysses",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/KogMaw.png"
    },
    {
        "name": "LeBlanc",
        "role": "mid",
        "description": "Manipulatrice",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Leblanc.png"
    },
    {
        "name": "Lee Sin",
        "role": "top",
        "description": "Moine aveugle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/LeeSin.png"
    },
    {
        "name": "Leona",
        "role": "top",
        "description": "Aube radieuse",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Leona.png"
    },
    {
        "name": "Lillia",
        "role": "top",
        "description": "Fleur timide",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Lillia.png"
    },
    {
        "name": "Lissandra",
        "role": "mid",
        "description": "Sorcière de glace",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Lissandra.png"
    },
    {
        "name": "Lucian",
        "role": "adc",
        "description": "Purificateur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Lucian.png"
    },
    {
        "name": "Lulu",
        "role": "support",
        "description": "Sorcière féérique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Lulu.png"
    },
    {
        "name": "Lux",
        "role": "mid",
        "description": "Dame de lumière",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Lux.png"
    },
    {
        "name": "Malphite",
        "role": "top",
        "description": "Éclat du monolithe",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Malphite.png"
    },
    {
        "name": "Malzahar",
        "role": "mid",
        "description": "Prophète du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Malzahar.png"
    },
    {
        "name": "Maokai",
        "role": "top",
        "description": "Tréant torturé",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Maokai.png"
    },
    {
        "name": "Maître Yi",
        "role": "top",
        "description": "Fine lame Wuju",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/MasterYi.png"
    },
    {
        "name": "Mel",
        "role": "mid",
        "description": "Reflet de l'âme",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Mel.png"
    },
    {
        "name": "Milio",
        "role": "support",
        "description": "Douce flamme",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Milio.png"
    },
    {
        "name": "Miss Fortune",
        "role": "adc",
        "description": "Chasseuse de primes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/MissFortune.png"
    },
    {
        "name": "Mordekaiser",
        "role": "top",
        "description": "Revenant de fer",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Mordekaiser.png"
    },
    {
        "name": "Morgana",
        "role": "support",
        "description": "Déchue",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Morgana.png"
    },
    {
        "name": "Naafiri",
        "role": "mid",
        "description": "la meute de fer",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Naafiri.png"
    },
    {
        "name": "Nami",
        "role": "support",
        "description": "Aquamancienne",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nami.png"
    },
    {
        "name": "Nasus",
        "role": "top",
        "description": "Gardien des sables",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nasus.png"
    },
    {
        "name": "Nautilus",
        "role": "top",
        "description": "Titan des profondeurs",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nautilus.png"
    },
    {
        "name": "Neeko",
        "role": "mid",
        "description": "Caméléon curieux",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Neeko.png"
    },
    {
        "name": "Nidalee",
        "role": "mid",
        "description": "Chasseresse bestiale",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nidalee.png"
    },
    {
        "name": "Nilah",
        "role": "top",
        "description": "Joie incarnée",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nilah.png"
    },
    {
        "name": "Nocturne",
        "role": "top",
        "description": "Éternel cauchemar",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nocturne.png"
    },
    {
        "name": "Nunu et Willump",
        "role": "top",
        "description": "Le Garçon et son yéti",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Nunu.png"
    },
    {
        "name": "Olaf",
        "role": "top",
        "description": "Berzerker",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Olaf.png"
    },
    {
        "name": "Orianna",
        "role": "mid",
        "description": "Demoiselle mécanique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Orianna.png"
    },
    {
        "name": "Ornn",
        "role": "top",
        "description": "Dieu de la forge volcanique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ornn.png"
    },
    {
        "name": "Pantheon",
        "role": "top",
        "description": "Lance éternelle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Pantheon.png"
    },
    {
        "name": "Poppy",
        "role": "top",
        "description": "Gardienne du marteau",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Poppy.png"
    },
    {
        "name": "Pyke",
        "role": "support",
        "description": "Éventreur des abysses",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Pyke.png"
    },
    {
        "name": "Qiyana",
        "role": "mid",
        "description": "Impératrice des éléments",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Qiyana.png"
    },
    {
        "name": "Quinn",
        "role": "adc",
        "description": "Ailes de Demacia",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Quinn.png"
    },
    {
        "name": "Rakan",
        "role": "support",
        "description": "Charmeur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Rakan.png"
    },
    {
        "name": "Rammus",
        "role": "top",
        "description": "Tatou blindé",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Rammus.png"
    },
    {
        "name": "Rek'Sai",
        "role": "top",
        "description": "Traqueuse du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/RekSai.png"
    },
    {
        "name": "Rell",
        "role": "top",
        "description": "Vierge de fer",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Rell.png"
    },
    {
        "name": "Renata Glasc",
        "role": "support",
        "description": "Baronne de la chimie",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Renata.png"
    },
    {
        "name": "Renekton",
        "role": "top",
        "description": "Dévoreur des sables",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Renekton.png"
    },
    {
        "name": "Rengar",
        "role": "mid",
        "description": "Fier traqueur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Rengar.png"
    },
    {
        "name": "Riven",
        "role": "top",
        "description": "Exilée brisée",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Riven.png"
    },
    {
        "name": "Rumble",
        "role": "top",
        "description": "Menace mécanisée",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Rumble.png"
    },
    {
        "name": "Ryze",
        "role": "mid",
        "description": "Mage runique",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ryze.png"
    },
    {
        "name": "Samira",
        "role": "adc",
        "description": "Rose du désert",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Samira.png"
    },
    {
        "name": "Sejuani",
        "role": "top",
        "description": "Fureur du nord",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Sejuani.png"
    },
    {
        "name": "Senna",
        "role": "support",
        "description": "Rédemptrice",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Senna.png"
    },
    {
        "name": "Sett",
        "role": "top",
        "description": "Patron",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Sett.png"
    },
    {
        "name": "Shaco",
        "role": "mid",
        "description": "Bouffon des ténèbres",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Shaco.png"
    },
    {
        "name": "Shen",
        "role": "top",
        "description": "Œil du crépuscule",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Shen.png"
    },
    {
        "name": "Shyvana",
        "role": "top",
        "description": "Demi-dragon",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Shyvana.png"
    },
    {
        "name": "Singed",
        "role": "top",
        "description": "Chimiste fou",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Singed.png"
    },
    {
        "name": "Sion",
        "role": "top",
        "description": "Colosse mort-vivant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Sion.png"
    },
    {
        "name": "Sivir",
        "role": "adc",
        "description": "Mercenaire du désert",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Sivir.png"
    },
    {
        "name": "Skarner",
        "role": "top",
        "description": "Souverain originel",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Skarner.png"
    },
    {
        "name": "Smolder",
        "role": "adc",
        "description": "Dragonnet flamboyant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Smolder.png"
    },
    {
        "name": "Sona",
        "role": "support",
        "description": "Virtuose de la harpe",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Sona.png"
    },
    {
        "name": "Soraka",
        "role": "support",
        "description": "Enfant des étoiles",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Soraka.png"
    },
    {
        "name": "Swain",
        "role": "mid",
        "description": "Grand général noxien",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Swain.png"
    },
    {
        "name": "Sylas",
        "role": "mid",
        "description": "Révolutionnaire déchaîné",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Sylas.png"
    },
    {
        "name": "Syndra",
        "role": "mid",
        "description": "Souveraine obscure",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Syndra.png"
    },
    {
        "name": "Séraphine",
        "role": "support",
        "description": "Chanteuse rêveuse",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Seraphine.png"
    },
    {
        "name": "Tahm Kench",
        "role": "top",
        "description": "Roi des rivières",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/TahmKench.png"
    },
    {
        "name": "Taliyah",
        "role": "mid",
        "description": "Tisseuse de pierres",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Taliyah.png"
    },
    {
        "name": "Talon",
        "role": "mid",
        "description": "Lame des ténèbres",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Talon.png"
    },
    {
        "name": "Taric",
        "role": "support",
        "description": "Bouclier de Valoran",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Taric.png"
    },
    {
        "name": "Teemo",
        "role": "adc",
        "description": "Éclaireur de Bandle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Teemo.png"
    },
    {
        "name": "Thresh",
        "role": "support",
        "description": "Garde aux chaînes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Thresh.png"
    },
    {
        "name": "Tristana",
        "role": "adc",
        "description": "Canonnière yordle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Tristana.png"
    },
    {
        "name": "Trundle",
        "role": "top",
        "description": "Roi des trolls",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Trundle.png"
    },
    {
        "name": "Tryndamere",
        "role": "top",
        "description": "Roi barbare",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Tryndamere.png"
    },
    {
        "name": "Twisted Fate",
        "role": "mid",
        "description": "Maître des cartes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/TwistedFate.png"
    },
    {
        "name": "Twitch",
        "role": "adc",
        "description": "Semeur de peste",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Twitch.png"
    },
    {
        "name": "Udyr",
        "role": "top",
        "description": "Gardien des esprits",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Udyr.png"
    },
    {
        "name": "Urgot",
        "role": "top",
        "description": "Broyeur",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Urgot.png"
    },
    {
        "name": "Varus",
        "role": "adc",
        "description": "Flèche de la vengeance",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Varus.png"
    },
    {
        "name": "Vayne",
        "role": "adc",
        "description": "Chasseresse nocturne",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Vayne.png"
    },
    {
        "name": "Veigar",
        "role": "mid",
        "description": "Seigneur des maléfices",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Veigar.png"
    },
    {
        "name": "Vel'Koz",
        "role": "mid",
        "description": "Œil du Néant",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Velkoz.png"
    },
    {
        "name": "Vex",
        "role": "mid",
        "description": "Ombre du désespoir",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Vex.png"
    },
    {
        "name": "Vi",
        "role": "top",
        "description": "Pacifieuse de Piltover",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Vi.png"
    },
    {
        "name": "Viego",
        "role": "top",
        "description": "Roi déchu",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Viego.png"
    },
    {
        "name": "Viktor",
        "role": "mid",
        "description": "Héraut de l'arcane",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Viktor.png"
    },
    {
        "name": "Vladimir",
        "role": "mid",
        "description": "Saigneur pourpre",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Vladimir.png"
    },
    {
        "name": "Volibear",
        "role": "top",
        "description": "Tempête impitoyable",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Volibear.png"
    },
    {
        "name": "Warwick",
        "role": "top",
        "description": "Fureur déchaînée de Zaun",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Warwick.png"
    },
    {
        "name": "Wukong",
        "role": "top",
        "description": "Roi des singes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/MonkeyKing.png"
    },
    {
        "name": "Xayah",
        "role": "adc",
        "description": "Rebelle",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Xayah.png"
    },
    {
        "name": "Xerath",
        "role": "mid",
        "description": "Mage suprême",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Xerath.png"
    },
    {
        "name": "Xin Zhao",
        "role": "top",
        "description": "Sénéchal de Demacia",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/XinZhao.png"
    },
    {
        "name": "Yasuo",
        "role": "top",
        "description": "Disgracié",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Yasuo.png"
    },
    {
        "name": "Yone",
        "role": "top",
        "description": "Inoublié",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Yone.png"
    },
    {
        "name": "Yorick",
        "role": "top",
        "description": "Berger des âmes",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Yorick.png"
    },
    {
        "name": "Yunara",
        "role": "adc",
        "description": "Foi inébranlable",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Yunara.png"
    },
    {
        "name": "Yuumi",
        "role": "support",
        "description": "Gardienne du Grimoire",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Yuumi.png"
    },
    {
        "name": "Zaahen",
        "role": "top",
        "description": "Incorruptible",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zaahen.png"
    },
    {
        "name": "Zac",
        "role": "top",
        "description": "Arme secrète",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zac.png"
    },
    {
        "name": "Zed",
        "role": "mid",
        "description": "Maître des ombres",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zed.png"
    },
    {
        "name": "Zeri",
        "role": "adc",
        "description": "Étincelle de Zaun",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zeri.png"
    },
    {
        "name": "Ziggs",
        "role": "mid",
        "description": "Expert des Hexplosifs",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Ziggs.png"
    },
    {
        "name": "Zilean",
        "role": "support",
        "description": "Gardien du Temps",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zilean.png"
    },
    {
        "name": "Zoé",
        "role": "mid",
        "description": "Manifestation du Crépuscule",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zoe.png"
    },
    {
        "name": "Zyra",
        "role": "mid",
        "description": "Dame aux ronces",
        "image": "https://ddragon.leagueoflegends.com/cdn/16.10.1/img/champion/Zyra.png"
    }
];


const builds = [
    {
        champion: 'Garen',
        role: 'TOP',
        items: ['Épée de Kaenic', 'Armure Abyssale', 'Manteau Spectre'],
        winrate: '54%'
    },
    {
        champion: 'Lee Sin',
        role: 'JUNGLE',
        items: ['Écaillures de Dragon', 'Flamme Bâtard', 'Gage de Tournoi'],
        winrate: '51%'
    },
    {
        champion: 'Ahri',
        role: 'MID',
        items: ['Baston', 'Bâton des Flots', 'Voile de Banshee'],
        winrate: '53%'
    },
    {
        champion: 'Ashe',
        role: 'ADC',
        items: ['Faux Infinie', 'Canon Lentille', 'Ange Gardien'],
        winrate: '52%'
    },
    {
        champion: 'Leona',
        role: 'SUPPORT',
        items: ['Cœur Gelé', 'Chevalière de Soleil', 'Égide de Feu Sacré'],
        winrate: '56%'
    }
];

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    if (sectionId === 'champions') {
        loadChampions();
    } else if (sectionId === 'builds') {
        loadBuilds();
    }
}

function setActiveNav(element) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    if (element) {
        element.classList.add('active');
    }
}

// ── Build database ─────────────────────────────────────────────────────────
// Item IDs from DDragon 16.10.1 — image URL: https://ddragon.leagueoflegends.com/cdn/16.10.1/img/item/{id}.png
const ITEM_IMG = id => `https://ddragon.leagueoflegends.com/cdn/16.10.1/img/item/${id}.png`;

const championBuilds = {
    // TOP fighters / tanks
    "Aatrox":      [{ label:"Build Standard", wr:"52%", items:[6631,3071,3161,3053,3026,3047] }],
    "Darius":      [{ label:"Build Tank-Fighter", wr:"54%", items:[6633,3071,3053,3742,3143,3047] }],
    "Garen":       [{ label:"Build Résistant", wr:"53%", items:[6662,3742,3083,3143,3065,3047] }],
    "Fiora":       [{ label:"Build Lames", wr:"51%", items:[3071,3044,3053,6609,3009,3074] }],
    "Camille":     [{ label:"Build Tanky", wr:"52%", items:[6631,3071,3044,3053,6609,3047] }],
    "Irelia":      [{ label:"Build Assassin", wr:"50%", items:[6631,3071,3044,6609,3053,3047] }],
    "Riven":       [{ label:"Build Burst", wr:"51%", items:[6631,3071,3161,6609,3053,3047] }],
    "Renekton":    [{ label:"Build Standard", wr:"52%", items:[6631,3053,3742,3071,3143,3047] }],
    "Sett":        [{ label:"Build Tanky", wr:"53%", items:[6662,3742,3053,3143,3083,3047] }],
    "Garen":       [{ label:"Build Résistant", wr:"53%", items:[6662,3742,3083,3143,3065,3047] }],
    "Ambessa":     [{ label:"Build Guerrier", wr:"51%", items:[6631,3071,3053,3161,6609,3047] }],
    "Cho'Gath":    [{ label:"Build Tank", wr:"54%", items:[3116,3083,3065,3143,3742,3111] }],
    "Malphite":    [{ label:"Build AP Tank", wr:"56%", items:[4632,3116,3065,3143,3742,3047] }],
    "Nasus":       [{ label:"Build Tank", wr:"52%", items:[6662,3742,3083,3053,3143,3047] }],
    "Ornn":        [{ label:"Build Tank", wr:"54%", items:[4632,3068,3742,3065,3143,3047] }],
    "Volibear":    [{ label:"Build Tank", wr:"52%", items:[6662,3742,3068,3065,3053,3047] }],
    "Gangplank":   [{ label:"Build Crit", wr:"50%", items:[6630,3508,3031,3094,3036,3009] }],
    "Gnar":        [{ label:"Build Tank", wr:"51%", items:[3742,3143,3053,3083,6662,3047] }],
    "Jayce":       [{ label:"Build AD", wr:"50%", items:[6630,3071,3033,3036,6609,3047] }],
    "Wukong":      [{ label:"Build Tank-Fight", wr:"52%", items:[6631,3742,3053,3143,3071,3047] }],
    "Yasuo":       [{ label:"Build Crit", wr:"49%", items:[3031,3046,6672,3086,3036,3009] }],
    "Yone":        [{ label:"Build Lethality/Crit", wr:"50%", items:[3031,6672,3046,3814,3036,3009] }],
    "Yorick":      [{ label:"Build Tank", wr:"53%", items:[6662,3742,3083,3143,3065,3047] }],
    "Tryndamere":  [{ label:"Build Crit", wr:"52%", items:[6672,3031,3046,3086,3036,3009] }],
    "Trundle":     [{ label:"Build Tank", wr:"53%", items:[6662,3742,3083,3053,3143,3047] }],
    "Urgot":       [{ label:"Build Tank", wr:"54%", items:[6631,3068,3053,3742,3143,3047] }],
    "Pantheon":    [{ label:"Build Lethality", wr:"51%", items:[6630,3814,3035,3033,6609,3047] }],
    "Warwick":     [{ label:"Build Tanky", wr:"52%", items:[6631,3053,3742,3065,3143,3047] }],
    "Xin Zhao":    [{ label:"Build Tanky", wr:"51%", items:[6631,3053,3742,3143,3065,3047] }],
    "Mordekaiser": [{ label:"Build AP", wr:"52%", items:[6656,4637,3116,3157,3065,3111] }],
    "Gragas":      [{ label:"Build AP Tank", wr:"50%", items:[4632,3068,3116,3143,3065,3111] }],
    "Heimerdinger":[{ label:"Build AP", wr:"53%", items:[4645,3135,3089,3157,3102,3020] }],
    "Kennen":      [{ label:"Build AP", wr:"51%", items:[4645,3089,3135,3157,3102,3020] }],
    "Quinn":       [{ label:"Build Lethality", wr:"50%", items:[6630,3814,3035,6609,3033,3047] }],
    "Teemo":       [{ label:"Build AP", wr:"52%", items:[4645,3135,3089,3157,3102,3020] }],
    "Dr. Mundo":   [{ label:"Build Tank", wr:"54%", items:[6662,3742,3083,3065,3143,3047] }],
    "Poppy":       [{ label:"Build Tank", wr:"52%", items:[3742,3053,3143,3065,4632,3047] }],
    "Singed":      [{ label:"Build Tank AP", wr:"53%", items:[4632,3068,3116,3065,3742,3111] }],
    "Olaf":        [{ label:"Build Tank-AD", wr:"52%", items:[6631,3742,3053,3065,3143,3047] }],

    // JUNGLE
    "Vi":          [{ label:"Build Tank", wr:"51%", items:[6631,3742,3053,3143,3065,3047] }],
    "Viego":       [{ label:"Build Assassin", wr:"50%", items:[6631,3161,3053,6609,3814,3047] }],
    "Lee Sin":     [{ label:"Build Standard", wr:"51%", items:[6631,3071,3053,3161,6609,3047] }],
    "Khazix":      [{ label:"Build Lethality", wr:"52%", items:[6630,3814,3035,3142,6609,3047] }],
    "Rengar":      [{ label:"Build Lethality", wr:"51%", items:[6630,3814,3035,3142,6609,3047] }],
    "Kindred":     [{ label:"Build Crit-AD", wr:"50%", items:[6672,3031,3046,3086,3036,3009] }],
    "Nocturne":    [{ label:"Build Lethality", wr:"52%", items:[6630,3814,6609,3035,3033,3047] }],
    "Master Yi":   [{ label:"Build Attack Speed", wr:"52%", items:[6672,3124,3091,3155,3031,3009] }],
    "Warwick":     [{ label:"Build Tank", wr:"52%", items:[6631,3053,3742,3065,3143,3047] }],
    "Amumu":       [{ label:"Build AP Tank", wr:"56%", items:[4632,3068,3116,3143,3065,3111] }],
    "Hecarim":     [{ label:"Build Tank", wr:"53%", items:[6631,3742,3053,3143,3065,3047] }],
    "Ekko":        [{ label:"Build AP Carry", wr:"51%", items:[4645,3135,3089,3157,3102,3020] }],
    "Nidalee":     [{ label:"Build AP", wr:"50%", items:[4645,3135,3089,3157,3165,3020] }],
    "Graves":      [{ label:"Build AD Jungle", wr:"51%", items:[6630,3071,3033,3814,3036,3047] }],
    "Fiddlesticks":[{ label:"Build AP", wr:"53%", items:[4645,3135,3089,3157,3102,3020] }],
    "Poppy":       [{ label:"Build Tank Jungle", wr:"52%", items:[3742,3053,3143,3065,4632,3047] }],
    "Diana":       [{ label:"Build AP", wr:"52%", items:[4645,3135,3089,3157,3102,3111] }],
    "Evelynn":     [{ label:"Build AP Assassin", wr:"51%", items:[4645,3135,3089,3157,3165,3020] }],
    "Elise":       [{ label:"Build AP", wr:"50%", items:[4645,3135,3089,3157,3165,3020] }],
    "Sejuani":     [{ label:"Build Tank", wr:"54%", items:[4632,3742,3068,3143,3065,3111] }],
    "Jarvan IV":   [{ label:"Build Tank", wr:"52%", items:[6631,3742,3068,3143,3065,3047] }],
    "Wukong":      [{ label:"Build Jungle", wr:"52%", items:[6631,3742,3053,3143,3071,3047] }],
    "Shaco":       [{ label:"Build Lethality", wr:"51%", items:[6630,3814,3035,3142,6609,3047] }],
    "Vi":          [{ label:"Build Tank Engage", wr:"51%", items:[6631,3742,3053,3143,3065,3047] }],
    "Zac":         [{ label:"Build Tank", wr:"54%", items:[4632,3742,3068,3143,3065,3111] }],
    "Bel'Veth":    [{ label:"Build Attack Speed", wr:"50%", items:[6672,3124,3091,3155,3031,3009] }],
    "Briar":       [{ label:"Build AD Tank", wr:"52%", items:[6631,3071,3053,3742,6609,3047] }],
    "Ivern":       [{ label:"Build Support Jungle", wr:"51%", items:[3050,3109,3190,3011,3068,3111] }],

    // MID
    "Ahri":        [{ label:"Build Carry", wr:"53%", items:[4645,3135,3165,3089,3157,3020] }],
    "Akali":       [{ label:"Build Assassin", wr:"50%", items:[4645,3135,3089,3157,3165,3020] }],
    "Zed":         [{ label:"Build Lethality", wr:"51%", items:[6630,3814,3035,3142,6609,3047] }],
    "Syndra":      [{ label:"Build Burst AP", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Lux":         [{ label:"Build Full AP", wr:"53%", items:[4645,3135,3089,3157,3102,3020] }],
    "Viktor":      [{ label:"Build AP Standard", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Orianna":     [{ label:"Build AP Standard", wr:"52%", items:[4645,3135,3089,3157,3165,3020] }],
    "Fizz":        [{ label:"Build AP Assassin", wr:"51%", items:[4645,3135,3089,3157,3165,3020] }],
    "Katarina":    [{ label:"Build AP Assassin", wr:"50%", items:[4645,3135,3165,3089,3157,3020] }],
    "Talon":       [{ label:"Build Lethality", wr:"51%", items:[6630,3814,3035,3142,6609,3047] }],
    "Annie":       [{ label:"Build Full AP", wr:"52%", items:[4645,3135,3089,3157,3165,3020] }],
    "Veigar":      [{ label:"Build Full AP", wr:"54%", items:[4645,3135,3089,3157,3165,3020] }],
    "Xerath":      [{ label:"Build Full AP", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Ziggs":       [{ label:"Build Full AP", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Cassiopeia":  [{ label:"Build AP", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Azir":        [{ label:"Build AP", wr:"50%", items:[4645,3135,3089,3165,3157,3020] }],
    "Galio":       [{ label:"Build AP Tank", wr:"52%", items:[4632,3068,3116,3157,3065,3111] }],
    "LeBlanc":     [{ label:"Build AP Burst", wr:"51%", items:[4645,3135,3089,3157,3165,3020] }],
    "Twisted Fate":[{ label:"Build AP", wr:"51%", items:[4645,3135,3089,3157,3165,3020] }],
    "Zoe":         [{ label:"Build AP Burst", wr:"51%", items:[4645,3135,3089,3157,3165,3020] }],
    "Malzahar":    [{ label:"Build AP", wr:"53%", items:[4645,3135,3089,3165,3157,3020] }],
    "Aurelion Sol":[{ label:"Build AP", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Aurora":      [{ label:"Build AP", wr:"51%", items:[4645,3135,3089,3157,3165,3020] }],
    "Taliyah":     [{ label:"Build AP Roam", wr:"51%", items:[4645,3135,3089,3165,3157,3020] }],
    "Qiyana":      [{ label:"Build Lethality", wr:"50%", items:[6630,3814,3035,3142,6609,3047] }],
    "Anivia":      [{ label:"Build AP", wr:"53%", items:[4645,3135,3089,3165,3157,3020] }],
    "Corki":       [{ label:"Build AD/AP", wr:"50%", items:[3508,3094,3031,3046,3036,3009] }],
    "Brand":       [{ label:"Build AP", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Vladimir":    [{ label:"Build AP", wr:"52%", items:[4637,3135,3089,3165,3157,3020] }],
    "Ryze":        [{ label:"Build AP Mana", wr:"50%", items:[4638,3135,3089,3165,3157,3020] }],
    "Ekko":        [{ label:"Build AP", wr:"51%", items:[4645,3135,3089,3157,3102,3020] }],
    "Elise":       [{ label:"Build AP Mid", wr:"50%", items:[4645,3135,3089,3165,3157,3020] }],
    "Evelynn":     [{ label:"Build AP Mid", wr:"51%", items:[4645,3135,3089,3165,3157,3020] }],

    // ADC
    "Jinx":        [{ label:"Build Crit", wr:"53%", items:[6672,3031,3094,3046,3036,3009] }],
    "Caitlyn":     [{ label:"Build Crit", wr:"52%", items:[6670,3031,3094,3046,3036,3009] }],
    "Ashe":        [{ label:"Build Crit", wr:"52%", items:[3031,3094,3046,6672,3036,3009] }],
    "Ezreal":      [{ label:"Build AD/AP", wr:"50%", items:[3087,3094,3046,3508,3031,3009] }],
    "Draven":      [{ label:"Build AD", wr:"51%", items:[3031,3094,3072,3046,3036,3009] }],
    "Jhin":        [{ label:"Build Crit Lethality", wr:"52%", items:[6670,3031,3094,3046,3033,3009] }],
    "Vayne":       [{ label:"Build Crit+Onhit", wr:"51%", items:[6672,3124,3031,3046,3091,3009] }],
    "Miss Fortune":[{ label:"Build Crit", wr:"52%", items:[6670,3031,3094,3046,3036,3009] }],
    "Lucian":      [{ label:"Build AD", wr:"50%", items:[6670,3031,3094,3046,3036,3009] }],
    "Tristana":    [{ label:"Build Crit+AS", wr:"52%", items:[6672,3031,3046,3094,3036,3009] }],
    "Sivir":       [{ label:"Build Crit", wr:"52%", items:[6672,3031,3094,3046,3036,3009] }],
    "Kog'Maw":     [{ label:"Build On-Hit", wr:"53%", items:[3124,3091,3115,6672,3046,3009] }],
    "Xayah":       [{ label:"Build Crit", wr:"52%", items:[6672,3031,3094,3046,3036,3009] }],
    "Aphelios":    [{ label:"Build Crit", wr:"50%", items:[6672,3031,3094,3046,3036,3009] }],
    "Kalista":     [{ label:"Build On-Hit", wr:"50%", items:[3124,3091,6672,3046,3031,3009] }],
    "Samira":      [{ label:"Build AD Crit", wr:"52%", items:[6672,3031,3094,3143,3046,3009] }],
    "Twitch":      [{ label:"Build On-Hit", wr:"51%", items:[6672,3124,3091,3031,3115,3009] }],
    "Varus":       [{ label:"Build Lethality", wr:"51%", items:[6670,3031,3094,3046,3033,3009] }],
    "Akshan":      [{ label:"Build Crit", wr:"50%", items:[6670,3031,3094,3046,3036,3009] }],
    "Nilah":       [{ label:"Build Crit", wr:"51%", items:[6672,3031,3094,3046,3036,3009] }],
    "Yunara":      [{ label:"Build ADC", wr:"51%", items:[6672,3031,3094,3046,3036,3009] }],
    "Corki":       [{ label:"Build ADC", wr:"50%", items:[3508,3094,3031,3046,3036,3009] }],

    // SUPPORT
    "Thresh":      [{ label:"Build Tank Support", wr:"52%", items:[3109,3190,3050,3068,3143,3111] }],
    "Lulu":        [{ label:"Build Bouclier", wr:"53%", items:[3050,3109,3190,3011,4642,3158] }],
    "Nautilus":    [{ label:"Build Tank Engage", wr:"54%", items:[4632,3742,3068,3143,3065,3111] }],
    "Leona":       [{ label:"Build Tank Engage", wr:"55%", items:[4632,3742,3068,3143,3065,3047] }],
    "Blitzcrank":  [{ label:"Build Tank", wr:"52%", items:[4632,3742,3068,3143,3065,3111] }],
    "Janna":       [{ label:"Build Enchanteur", wr:"54%", items:[3050,3109,3190,3011,4642,3158] }],
    "Soraka":      [{ label:"Build Heal Support", wr:"54%", items:[3050,3109,3116,3011,4642,3158] }],
    "Nami":        [{ label:"Build Enchanteur", wr:"53%", items:[3050,3109,3011,3190,4642,3158] }],
    "Bard":        [{ label:"Build AP Tank", wr:"51%", items:[4632,3068,3116,3109,3065,3111] }],
    "Zilean":      [{ label:"Build AP Support", wr:"53%", items:[4632,3116,3157,3190,3065,3158] }],
    "Morgana":     [{ label:"Build AP Support", wr:"52%", items:[4632,3116,3157,3190,3065,3158] }],
    "Zyra":        [{ label:"Build AP Support", wr:"52%", items:[4632,3116,3157,3190,3065,3158] }],
    "Lux":         [{ label:"Build AP Support", wr:"52%", items:[4645,3135,3089,3157,3165,3020] }],
    "Senna":       [{ label:"Build AD Support", wr:"51%", items:[3031,3094,3046,6672,3036,3009] }],
    "Yuumi":       [{ label:"Build Enchanteur", wr:"50%", items:[3050,3109,3011,4642,3116,3158] }],
    "Renata Glasc":[{ label:"Build AP Support", wr:"51%", items:[4632,3116,3157,3190,3065,3158] }],
    "Seraphine":   [{ label:"Build AP Carry", wr:"52%", items:[4645,3135,3089,3165,3157,3020] }],
    "Vel'Koz":     [{ label:"Build AP Support", wr:"52%", items:[4645,3135,3089,3157,3165,3020] }],
    "Brand":       [{ label:"Build AP Support", wr:"51%", items:[4645,3135,3089,3165,3157,3020] }],
    "Pyke":        [{ label:"Build Lethality", wr:"51%", items:[6630,3814,3035,3142,6609,3047] }],
    "Karma":       [{ label:"Build Enchanteur", wr:"52%", items:[3050,3109,3190,3011,4642,3158] }],
    "Sona":        [{ label:"Build Enchanteur", wr:"54%", items:[3050,3109,3190,3011,4642,3158] }],
    "Rakan":       [{ label:"Build Tank Engage", wr:"52%", items:[3109,3190,4632,3742,3068,3111] }],
    "Milio":       [{ label:"Build Enchanteur", wr:"53%", items:[3050,3109,3011,3190,4642,3158] }],
};

// Fallback build par rôle si le champion n'est pas dans la liste
const roleFallback = {
    top:     [{ label:"Build Standard Top", wr:"50%", items:[6631,3053,3742,3143,3065,3047] }],
    jungle:  [{ label:"Build Standard Jungle", wr:"50%", items:[6631,3742,3053,3143,3065,3047] }],
    mid:     [{ label:"Build Standard Mid", wr:"50%", items:[4645,3135,3089,3157,3165,3020] }],
    adc:     [{ label:"Build Standard ADC", wr:"50%", items:[6672,3031,3094,3046,3036,3009] }],
    support: [{ label:"Build Standard Support", wr:"50%", items:[3109,3190,4632,3742,3065,3111] }],
};

// Item names lookup (IDs les plus courants)
const itemNames = {
    1001:"Bottes",3006:"Bottes de la lucidité",3009:"Bottes des Champions",3020:"Bottes du Sorcier",3047:"Semelles d'Armure",
    3111:"Bottes de la Légèreté",3158:"Bottes d'Ionie",
    3031:"Lame de l'infini",3072:"Soif de Sang",3086:"Zéale Fantôme",3094:"Tir Rapide",3046:"Lame Sifflante",3036:"Briseur de Plaque",
    3033:"Mortal Reminder",3035:"Frappe Abyssale",3142:"Crête Juvéile",3814:"Lame des Abyss",
    6630:"Bourreau Nocturne",6670:"Glaive Hémorragique",6671:"Épée Spectrale",6672:"Kranken Rage",6609:"Éclat de Pierre",
    6692:"Éclat de Nuit",6676:"Nœud d'Étoile",6695:"Seul Survivant",
    3071:"Briseur Noir",3033:"Mortal Reminder",3161:"Coup de Faucille",3053:"Gauntlet de Steraks",
    3143:"Randuins Augure",3742:"Protège-os",3083:"Armure de Warmogs",3065:"Manteau de l'Aube",3068:"Flamme de Sunfire",
    6631:"Stridebreaker",6632:"Divine Sunderer",6633:"Trinity Force",6662:"Plaque Iceborn",
    4632:"Soufflure du Vide",4637:"Sablier de Liandry",4638:"Bâton du Flux",4645:"Rabadon",
    3135:"Lance Vide",3089:"Chapeau de Rabadon",3102:"Manteau de Banshee",3157:"Sablier de Zhonyas",3116:"Orbe du Rylay",
    3165:"Morellonomicon",3128:"Goule Hatreuse",
    6656:"Mélodie des Ombres",6657:"Livre de Luden",6621:"Couronne de Nocturne",
    3124:"Shiv de Nashors",3091:"Esprit du Sorcier",3115:"Nashors Tooth",3155:"Hexdrinker",
    3026:"Ange Gardien",3050:"Chevalière Ardente",3109:"Bouclier Solaire",3190:"Bouclier de Locket",
    3011:"Brillance Glacée",4642:"Orbe Élémentaire",3023:"Cœur Glacé",
    4403:"Bouclier du Preux",8001:"Sterak Gage",3039:"Méridien Archangélique",
    3074:"Hydre Brutale",3748:"Vraie Hydre",3078:"Trinity Force",3044:"Phage",
};

function getItemName(id) {
    return itemNames[id] || `Item ${id}`;
}

function getChampionBuilds(champion) {
    return championBuilds[champion.name] || roleFallback[champion.role] || roleFallback.mid;
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function createModal() {
    if (document.getElementById('buildModal')) return;
    const modal = document.createElement('div');
    modal.id = 'buildModal';
    modal.className = 'build-modal';
    modal.innerHTML = `
        <div class="build-modal-backdrop" onclick="closeModal()"></div>
        <div class="build-modal-content">
            <button class="modal-close" onclick="closeModal()">✕</button>
            <div id="modalBody"></div>
        </div>
    `;
    document.body.appendChild(modal);
}

function openChampionModal(champion) {
    createModal();
    const builds = getChampionBuilds(champion);
    const patch = "16.10.1";

    const buildsHTML = builds.map(b => `
        <div class="modal-build-block">
            <div class="modal-build-header">
                <span class="modal-build-label">${b.label}</span>
                <span class="modal-winrate">Winrate <strong>${b.wr}</strong></span>
            </div>
            <div class="modal-items-row">
                ${b.items.map(id => `
                    <div class="modal-item-slot" title="${getItemName(id)}">
                        <img
                            src="https://ddragon.leagueoflegends.com/cdn/${patch}/img/item/${id}.png"
                            alt="${getItemName(id)}"
                            onerror="this.src='https://ddragon.leagueoflegends.com/cdn/${patch}/img/item/1001.png'"
                        >
                        <span class="modal-item-name">${getItemName(id)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    document.getElementById('modalBody').innerHTML = `
        <div class="modal-champion-header">
            <img src="${champion.image}" alt="${champion.name}" class="modal-champ-img"
                 onerror="this.style.display='none'">
            <div>
                <h2 class="modal-champ-name">${champion.name}</h2>
                <p class="modal-champ-title">${champion.description}</p>
                <span class="modal-role-badge">${champion.role.toUpperCase()}</span>
            </div>
        </div>
        <div class="modal-builds-section">
            <h3 class="modal-section-title">⚔️ BUILDS RECOMMANDÉS</h3>
            ${buildsHTML}
        </div>
    `;

    document.getElementById('buildModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('buildModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── loadChampions ─────────────────────────────────────────────────────────────
function loadChampions() {
    const championsList = document.getElementById('championsList');
    championsList.innerHTML = '';

    champions.forEach(champion => {
        const card = document.createElement('div');
        card.className = 'champion-card';
        card.setAttribute('data-role', champion.role);
        card.style.cursor = 'pointer';
        card.onclick = () => openChampionModal(champion);
        card.innerHTML = `
            <div class="champion-img-wrapper">
                <img
                    src="${champion.image}"
                    alt="${champion.name}"
                    class="champion-img"
                    loading="lazy"
                    onerror="this.style.display='none'; this.parentElement.classList.add('no-img');"
                >
                <div class="champion-card-overlay">
                    <span class="card-build-hint">⚔️ Voir le build</span>
                </div>
            </div>
            <div class="champion-card-body">
                <h4>${champion.name}</h4>
                <p class="role">${champion.role.toUpperCase()}</p>
                <p class="description">${champion.description}</p>
            </div>
        `;
        championsList.appendChild(card);
    });
}

function filterChampions() {
    const searchTerm = document.getElementById('championSearch').value.toLowerCase();
    const roleFilter = document.getElementById('roleFilter').value;
    const cards = document.querySelectorAll('.champion-card');

    cards.forEach(card => {
        const name = card.querySelector('h4').textContent.toLowerCase();
        const role = card.getAttribute('data-role');
        const matchesSearch = name.includes(searchTerm);
        const matchesRole = !roleFilter || role === roleFilter;

        card.style.display = matchesSearch && matchesRole ? 'block' : 'none';
    });
}

function loadBuilds() {
    const buildsList = document.getElementById('buildsList');
    buildsList.innerHTML = '';

    builds.forEach(build => {
        const card = document.createElement('div');
        card.className = 'build-card';
        const itemsHTML = build.items.map(item => `<span class="item-badge">${item}</span>`).join('');

        card.innerHTML = `
            <h3>${build.champion}</h3>
            <p class="role">${build.role}</p>
            <p><strong>Taux de victoire:</strong> <span style="color: var(--success);">${build.winrate}</span></p>
            <p style="margin-top: 1rem;"><strong>Items recommandés:</strong></p>
            <div class="items">${itemsHTML}</div>
        `;

        buildsList.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    showSection('accueil');
    setActiveNav(document.querySelector('.nav-link.active') || document.querySelector('.nav-link'));
});

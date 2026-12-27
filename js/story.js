// Tous les textes du jeu
export const S={ch:0,done:[],docs:[],traces:[],name:'',snd:1,hn:0};
const N=()=>S.name||'vous';
export const INTRO=['La lettre est arrivée ce matin.','Le cachet de la poste porte la date de demain.','Dans l’enveloppe : une clé, une adresse, et cette phrase.','« Nous avons gardé votre place. »'];
export const CH=[null,
 {n:'I',t:'Le coffret',s:'Maison Aubret, le cabinet'},
 {n:'II',t:'La grande horloge',s:'Le hall, plus tard. Ou un peu avant'},
 {n:'III',t:'La machine à écouter',s:'La chambre sourde'},
 {n:'IV',t:'La maison dans la maison',s:'Le grenier'},
 {n:'3 h 07',t:'La troisième place',s:'La salle à manger'}];
export const DOCS={
 lettre:{t:'La lettre',b:()=>`${S.name||'À vous'},

Vous ne me connaissez pas encore, ou bien vous ne vous en souvenez plus. Je ne sais jamais dans quel ordre cela se passe.

Mon frère Anselme a laissé un coffret sur la table du cabinet. Il ne s’ouvre que la nuit.

Ne remettez pas les horloges à l’heure : elles le sont. Et si vous entendez respirer, ne craignez rien. C’est la maison qui écoute.

Nous avons gardé votre place.`,f:'Irène Aubret'},
 carnet:{t:'Carnet d’Anselme',b:()=>`3 novembre 1931.
Toutes mes horloges retardent d’une minute par nuit. Je les ai démontées, huilées, remplacées. Rien n’y fait.

9 novembre.
J’ai compris. Elles ne retardent pas. C’est la nuit qui est trop longue.

Entre 3 h 07 et 3 h 08, il y a une minute de trop. Cette montre s’y arrête. Pressez-la, et vous y serez aussi.

On y voit ce qui a été caché. On y est vu.`,f:'A.'},
 photo:{t:'Au dos de la photographie',b:()=>`14 novembre 1931.

La nuit où nous étions trois.

(d’une autre encre)
Alors qui tenait l’appareil ?`},
 note2:{t:'Mot glissé sous la cloche',b:()=>`Elle ne repartira que complète : un balancier, trois roues.

La troisième roue, je l’ai rangée là où personne ne range rien : dans la minute.

Ensuite, donnez-lui l’heure que donnent toutes les autres. Puis la lune de la nuit où nous étions trois.`,f:'Anselme'},
 almanach:{t:'Almanach, novembre 1931',b:()=>`Le 9 : nouvelle lune
Du 10 au 16 : premier croissant
Le 17 : premier quartier
Du 18 au 24 : lune gibbeuse
Le 25 : pleine lune
Du 26 au 30 : lune décroissante

(au crayon, en face du 14)
Temps clair. Il est entré sans que la porte s’ouvre.`},
 registre:{t:'Registre de la maison',b:()=>`Habitants, année 1931.

Irène Aubret, acousticienne.
Anselme Aubret, horloger.
▒▒▒▒▒▒▒▒▒▒▒▒

Le troisième nom a été gratté jusqu’à trouer le papier. Dessous, page suivante, la même main a écrit :

« Couverts à mettre chaque soir : trois. Ne pas demander pour qui. »`},
 machine:{t:'Notes d’Irène',b:()=>`Ma machine n’enregistre pas les sons. Elle enregistre ce qui reste quand on les a tous enlevés.

Pour l’entendre, il faut l’accorder : amplitude, fréquence, timbre. La bonne courbe n’est pas sur le verre. Elle n’y est que pendant la minute.

La voix dit le lundi ce que je dirai le mardi. J’ai cessé de parler, pour voir. Elle a continué.

Alors ce n’est pas elle qui me répète.`,f:'Irène'},
 cyl1:{t:'Cylindre du 14 novembre',b:()=>`« Trois heures sept. Je suis à ma machine. Anselme est dans le hall, il remonte la grande horloge. Je n’entends rien d’anormal.

Si.

Quelqu’un tire une chaise dans la salle à manger. Nous n’attendons personne.

Il s’est assis. Il fredonne. Cinq notes… Maman nous chantait cela. Personne d’autre ne peut le savoir.

Anselme ? Anselme, tu l’entends aussi ? »`},
 cyl2:{t:'Cylindre noir, à rebours',b:()=>`« ${N()}…

Vous êtes en retard d’une minute.

Ne cherchez pas qui je suis. Cherchez depuis quand vous êtes là. »`},
 maison:{t:'Mot d’Anselme, au grenier',b:()=>`J’ai construit la maison au vingtième. J’y ai tout mis : les meubles, les tapis, nous.

Chaque matin, je retrouve les figurines ailleurs. Cette nuit, j’ai trouvé une pièce que je n’ai pas faite.

Remettez chacun là où il était le 14 novembre, à 3 h 07. La maison se rappellera.

Pour la dernière pièce, il n’y a pas de clé. Il n’y a qu’un endroit d’où la regarder.`,f:'A.'},
 carton:{t:'Un carton de table',b:()=>`« ${S.name||'Vous'} »

C’est un carton de table, comme on en pose devant les assiettes les jours d’invités.

L’encre a bruni. Elle a au moins quatre-vingts ans.

L’écriture est la vôtre.`},
 page:{t:'La page arrachée',b:()=>`Compte des habitants.

1931 : deux, puis trois.
1932 : trois.
1933 : un.

Il n’y a plus que la troisième personne. Elle met toujours trois couverts. Elle écrit des lettres, elle les date de demain.

À chaque réponse, elle change de prénom.`}
};
export const PISTES=[['lettre','Qui poste une lettre datée de demain ?'],['photo','Qui tenait l’appareil, la nuit du 14 novembre ?'],['registre','Qui a gratté le troisième nom ? Et pour protéger qui ?'],['machine','La voix répète-t-elle Irène, ou est-ce Irène qui répète la voix ?'],['cyl1','Comment pouvait-il connaître la berceuse ?'],['cyl2','Depuis quand êtes-vous dans la maison ?'],['maison','Qui a construit la pièce qu’Anselme n’a pas faite ?'],['carton','Pourquoi l’écriture est-elle la vôtre ?'],['page','Et si la troisième personne était toujours celle qui lit ?']];
export const TRACES={t1:'Trois couverts',t2:'On y est vu',t3:'Irène n’a pas de frère',t4:'Ne répondez pas si l’on frappe deux fois',t5:'J’étais là avant la maison',t6:'Elle a cessé de parler en 1929',t7:'Ce n’est pas la première fois',t8:'Vous avez déjà lu ceci'};
export const ITEMS={cle:'Petite clé',balancier:'Balancier',roueP:'Petite roue',roueM:'Roue moyenne',roueG:'Grande roue',manivelle:'Manivelle',cylindre:'Cylindre de cire',noir:'Cylindre noir',figX:'Figurine sans visage',figI:'Figurine d’Irène',figA:'Figurine d’Anselme'};
export const FINS={
 rester:{t:'La place',l:['Vous tirez la chaise. Elle est encore tiède.','En face, quelqu’un soupire, comme on soupire quand on a longtemps attendu.','Dans le hall, l’horloge sonne 3 h 08.','Pour la première fois depuis 1931, elle est à l’heure.','Au matin, la salle est vide. Trois assiettes ont servi.','Sur le bureau, il y a une plume, du papier, et votre écriture :','« Vous ne me connaissez pas encore, ou bien vous ne vous en souvenez plus… »']},
 partir:{t:'Le retour',l:['Vous ne vous retournez pas.','Derrière vous, une chaise racle doucement le parquet.','Dehors, il fait jour. Le sol est sec. Il n’a peut-être jamais plu.','Votre montre indique 3 h 08. Elle l’indiquera toujours.','Chez vous, rien n’a bougé.','Sauf la table. Trois couverts sont mis.','Et sur l’assiette du milieu, une enveloppe. Le cachet porte la date de demain.']}};

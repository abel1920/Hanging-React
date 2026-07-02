let words: string[] = [
    'PERRO',
    'GATO',
    'LUNA',
    'TECLADO',
    'ESTADOS UNIDOS',
    'DIVORCIO'
]
export function getWord() {

    const randomIndex = Math.floor(Math.random() * words.length)

    return words [randomIndex]

}
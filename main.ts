input.onButtonPressed(Button.A, function () {
    notes_selected.unshift(randint(1, 127))
    notes_selected.unshift(randint(1, 127))
})
let notes_selected: number[] = []
notes_selected = []
let notes_playing: number[] = []
let notes_on: number[] = []
let notes_off: number[] = []
basic.showString("Hello")
basic.forever(function () {
    for (let value of notes_selected) {
        basic.showNumber(value)
        basic.showString(".")
    }
    basic.pause(500)
    basic.showString(":")
    basic.showNumber(notes_selected.length)
    basic.showString(":")
    // Find notes that need to be turned on. That is selected and not currently playing. -1 means not found
    for (let note of notes_selected) {
        if (notes_playing.indexOf(note) == -1) {
            notes_on.push(note)
        }
    }
    for (let note of notes_playing) {
        if (notes_playing.indexOf(note) == -1) {
            notes_off.push(note)
        }
    }
})

input.onButtonPressed(Button.A, function () {
    basic.showString("HELLO VIVIAN")
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("HELLO PARKER")
    basic.clearScreen()
})
basic.forever(function () {
    basic.showIcon(IconNames.Ghost)
    basic.pause(100)
    basic.showIcon(IconNames.Ghost)
    basic.clearScreen()
})

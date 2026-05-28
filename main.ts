input.onPinPressed(TouchPin.P0, function () {
    kBit.setLed(25, 25, 25)
    kBit.ledBrightness(56)
})
input.onButtonPressed(Button.A, function () {
    basic.showString("HELLO VIVIAN")
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("HELLO PARKER")
    basic.clearScreen()
})
basic.forever(function () {
    basic.showIcon(IconNames.SmallHeart)
    basic.pause(100)
    basic.showIcon(IconNames.Heart)
    basic.clearScreen()
})

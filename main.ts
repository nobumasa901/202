function sendString (data: string) {
    送信確認()
    i = 0
    data = "" + data + "\r"
    let buffer = control.createBuffer(data.length)
while (i <= data.length - 1) {
        buffer.setNumber(NumberFormat.UInt8LE, i, data.charCodeAt(i))
i += 1
    }
    pins.i2cWriteBuffer(slaveAddress, buffer)
}
input.onButtonPressed(Button.A, function () {
    発報通知()
})
function 復旧通知 () {
    pins.digitalWritePin(DigitalPin.P2, 1)
    led.plot(4, 0)
    basic.pause(500)
    message = " fukkyu-."
    sendString(message)
    basic.pause(2000)
    led.unplot(4, 0)
    発報 = 0
    pins.digitalWritePin(DigitalPin.P2, 0)
}
input.onButtonPressed(Button.B, function () {
    復旧通知()
})
function 送信確認 () {
    送信中 = 42
    while (送信中 == 42) {
        pins.i2cWriteNumber(
        slaveAddress,
        13,
        NumberFormat.Int8LE,
        true
        )
        basic.pause(10)
        送信中 = pins.i2cReadNumber(slaveAddress, NumberFormat.UInt8LE, true)
        basic.pause(10)
    }
}
function 発報通知 () {
    pins.digitalWritePin(DigitalPin.P2, 1)
    led.plot(4, 0)
    basic.pause(500)
    message = " ha_tsupo-."
    sendString(message)
    basic.pause(2000)
    led.unplot(4, 0)
    発報 = 1
    pins.digitalWritePin(DigitalPin.P2, 0)
}
let start = 0
let 送信中 = 0
let message = ""
let 発報 = 0
let slaveAddress = 0
let i = 0
let data2 = ""
let data = ""
slaveAddress = 46
pins.setPull(pins.digitalReadPin(DigitalPin.P1), PinPullMode.PullUp)
pins.setPull(DigitalPin.P19, PinPullMode.PullUp)
pins.setPull(DigitalPin.P20, PinPullMode.PullUp)
pins.setEvents(DigitalPin.P1, PinEventType.None)
発報 = 0
basic.forever(function () {
    while (pins.digitalReadPin(DigitalPin.P1) == 0) {
        basic.pause(100)
    }
    start = control.millis()
    while (control.millis() - start < 100) {
        basic.pause(100)
    }
    if (pins.digitalReadPin(DigitalPin.P1) == 1 && 発報 == 1) {
        復旧通知()
    }
})
basic.forever(function () {
    if (pins.digitalReadPin(DigitalPin.P1) == 0) {
        led.plot(4, 4)
    } else {
        led.unplot(4, 4)
    }
})
basic.forever(function () {
    while (pins.digitalReadPin(DigitalPin.P1) == 1) {
        basic.pause(200)
    }
    if (pins.digitalReadPin(DigitalPin.P1) == 0 && 発報 == 0) {
        発報通知()
    }
})

def sendString(data: str):
    global i
    送信確認()
    i = 0
    data = "" + data + "\r"
    buffer = bytearray(len(data))
    while i <= len(data) - 1:
        buffer.set_number(NumberFormat.UINT8_LE, i, data.char_code_at(i))
        i += 1
    pins.i2c_write_buffer(slaveAddress, buffer)

def on_button_pressed_a():
    発報通知()
input.on_button_pressed(Button.A, on_button_pressed_a)

def 復旧通知():
    global message, 発報
    led.plot(2, 0)
    message = "pi- ichi'bann fukkyu-."
    sendString(message)
    basic.pause(100)
    led.unplot(2, 0)
    発報 = 0

def on_button_pressed_b():
    復旧通知()
input.on_button_pressed(Button.B, on_button_pressed_b)

def 送信確認():
    global 送信中
    送信中 = 42
    while 送信中 == 42:
        pins.i2c_write_number(slaveAddress, 13, NumberFormat.INT8_LE, True)
        basic.pause(10)
        送信中 = pins.i2c_read_number(slaveAddress, NumberFormat.UINT8_LE, True)
        basic.pause(10)
def 発報通知():
    global message, 発報
    led.plot(0, 0)
    message = "pi- ichi'bann ha_tsupo-."
    sendString(message)
    basic.pause(100)
    led.unplot(0, 0)
    発報 = 1
start = 0
送信中 = 0
message = ""
発報 = 0
slaveAddress = 0
i = 0
data2 = ""
slaveAddress = 46
pins.set_pull(pins.digital_read_pin(DigitalPin.P1), PinPullMode.PULL_UP)
pins.set_pull(DigitalPin.P19, PinPullMode.PULL_UP)
pins.set_pull(DigitalPin.P20, PinPullMode.PULL_UP)
pins.set_events(DigitalPin.P1, PinEventType.NONE)
発報 = 0

def on_forever():
    global start
    while pins.digital_read_pin(DigitalPin.P1) == 0:
        basic.pause(100)
    start = control.millis()
    while control.millis() - start < 100:
        basic.pause(100)
    if pins.digital_read_pin(DigitalPin.P1) == 1 and 発報 == 1:
        復旧通知()
basic.forever(on_forever)

def on_forever2():
    if pins.digital_read_pin(DigitalPin.P1) == 0:
        led.plot(4, 4)
    else:
        led.unplot(4, 4)
basic.forever(on_forever2)

def on_forever3():
    while pins.digital_read_pin(DigitalPin.P1) == 1:
        basic.pause(100)
    if pins.digital_read_pin(DigitalPin.P1) == 0 and 発報 == 0:
        発報通知()
basic.forever(on_forever3)

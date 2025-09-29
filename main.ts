input.onGesture(Gesture.Shake, function () {
    music.play(music.tonePlayable(587, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    led.plot(0, 0)
})

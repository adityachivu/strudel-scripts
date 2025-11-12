setCpm(136/4)

register('acidenv', (x, pat) => pat.lpf(100)
  .lpenv(x * 9).lps(.2).lpd(.12)
)

$: n("<0 4 0 9 7>*16").scale("g:minor").trans(-12).s("sawtooth")
  .acidenv(slider(0.589))
  ._pianoroll()

// $: n("<0>*16").scale("g:minor").trans(-24).s("supersaw")
  .acidenv(slider(0.617))

$: s("tbd:2!4").duck("3:4:5:6")








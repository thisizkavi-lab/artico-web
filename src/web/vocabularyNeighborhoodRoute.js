// Editorial map: north is up. The same walker always starts on Cedar Street,
// travelling north past one or more named intersections.
export const origin = [306,309]
export const routeStops = {
  firstLeft: {
    term:'take the first left',
    points:[origin,[306,251],[166,251]],
    en:'Walk north. At the first crossing, turn left toward the park.',
    ja:'北へ進みます。最初の交差点で公園のほうへ左折します。',
  },
  secondRight:{
    term:'take the second right',
    points:[origin,[306,251],[306,160],[466,160]],
    en:'Pass the first crossing. At the second crossing, turn right toward the library.',
    ja:'最初の交差点を通り過ぎます。二つ目の交差点で図書館のほうへ右折します。',
  },
  busStop:{
    term:'stop at',
    points:[origin,[306,251],[306,160],[306,65]],
    en:'Keep walking north. Stop at the bus stop, without turning.',
    ja:'そのまま北へ歩きます。曲がらずにバス停で止まります。',
  },
}
export function lineFor(points) {
  return points.map(([x,y],i) => (i ? 'L' : 'M')+x+' '+y).join(' ')
}

/** Colour tokens from the Uttirna design system (Colour tokens page): one set of names, two themes. */
export const light = {
  bg: '#F6F9FA', sf: '#FFFFFF', nav: '#FFFFFF', sf2: '#EEF3F5', ln: '#DCE5EA', ln2: '#C5D2DA', faint: '#9FB0BC',
  ink: '#10222C', ink2: '#3E5260', mut: '#5B6E7B',
  pri: '#1F7F77', priPress: '#18665F', mist: '#E1F1EF', priInk: '#155C56', onPri: '#FFFFFF',
  amb: '#F2B84B', ambT: '#FDF1D8', ambInk: '#7A4F00', ambLine: '#B07A12', onAmb: '#1A1406',
  ok: '#1E7A4C', okT: '#E4F3EA', okInk: '#155C3A',
  bad: '#B3261E', badT: '#FBEAE8', badInk: '#7D1A14',
  stair: '#B9DDD8', sun: '#F7D894',
  scrim: 'rgba(16,34,44,0.45)', shadow: 'rgba(16,34,44,0.16)',
};

export type Colors = typeof light;

export const dark: Colors = {
  bg: '#0E1A24', sf: '#15242F', nav: '#0B151D', sf2: '#1B2D3A', ln: '#23384A', ln2: '#3B5163', faint: '#5E7383',
  ink: '#E8EEF2', ink2: '#C9D5DC', mut: '#9FB0BC',
  pri: '#4FB3A9', priPress: '#3E9A91', mist: '#163A3F', priInk: '#7FD3CA', onPri: '#0E1A24',
  amb: '#F2B84B', ambT: '#2B2A1E', ambInk: '#F2C66E', ambLine: '#F2B84B', onAmb: '#1A1406',
  ok: '#7FD1A0', okT: '#17332A', okInk: '#9BDDB6',
  bad: '#F08A7E', badT: '#3A2022', badInk: '#F6B0A8',
  stair: '#1F4A50', sun: '#5A4A22',
  scrim: 'rgba(0,0,0,0.6)', shadow: 'rgba(0,0,0,0.4)',
};

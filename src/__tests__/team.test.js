import { Team, Character } from '../app';

const player = new Character({name: 'Персонаж1', damage: 40});

test('персонаж', () => {
  const team = new Team();  
  team.add(player);
  expect(team.members).toEqual(new Set([player]));
});

test('ошибка', () => {
  const team = new Team();
  team.add(player);
  expect(() => team.add(player)).toThrow('Error');
});

test('персонажи', () => {
  const player1 = new Character({name: 'Персонаж2', damage: 70});
  const player2 = new Character({name: 'Персонаж3', damage: 30});
  const team = new Team();  
  team.addAll(player, player1, player2);

    expect(team.members).toEqual(new Set([player, player1, player2]));
});

test('массив', () => {
  const team = new Team();
  team.add(player);
  expect(team.toArray()).toEqual([player]);
});
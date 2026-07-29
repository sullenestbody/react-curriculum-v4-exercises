export default function SnackList() {
  const snacks = [
    { name: 'Granola bars', rank: 5 },
    { name: 'Pretzels', rank: 4 },
    { name: 'Popcorn', rank: 3 },
    { name: 'Potstickers', rank: 2 },
    { name: 'Chocolate', rank: 1 },
  ];

  const sortedSnacks = snacks.toSorted(
    (firstSnack, secondSnack) => firstSnack.rank - secondSnack.rank
  );

  return (
    <ol>
      {sortedSnacks.map((snack) => (
        <li key={snack.name}>
          #{snack.rank}: {snack.name}
        </li>
      ))}
    </ol>
  );
}
